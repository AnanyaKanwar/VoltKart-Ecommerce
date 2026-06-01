jest.mock('../../src/models/user.model', () => ({
  findOne: jest.fn(),
  create: jest.fn(),
  findById: jest.fn()
}));
jest.mock('../../src/utils/jwt.utils', () => ({
  generateToken: jest.fn()
}));

const User = require('../../src/models/user.model');
const { generateToken } = require('../../src/utils/jwt.utils');
const authService = require('../../src/services/auth.service');

describe('auth.service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('creates a normalized user and returns token payload', async () => {
      const createdUser = {
        _id: 'user-1',
        role: 'user',
        toJSON: jest.fn().mockReturnValue({ _id: 'user-1', email: 'test@example.com' })
      };
      User.findOne.mockResolvedValue(null);
      User.create.mockResolvedValue(createdUser);
      generateToken.mockReturnValue('token-123');

      const result = await authService.register({
        name: '  Test User  ',
        email: 'TEST@EXAMPLE.COM ',
        password: 'secret123'
      });

      expect(User.findOne).toHaveBeenCalledWith({ email: 'test@example.com' });
      expect(User.create).toHaveBeenCalledWith({
        name: 'Test User',
        email: 'test@example.com',
        password: 'secret123'
      });
      expect(generateToken).toHaveBeenCalledWith('user-1', 'user');
      expect(result).toEqual({
        token: 'token-123',
        user: { _id: 'user-1', email: 'test@example.com' }
      });
    });

    it('throws when email already exists', async () => {
      User.findOne.mockResolvedValue({ _id: 'existing' });

      await expect(authService.register({ email: 'test@example.com' })).rejects.toThrow('Email already registered');
    });

    it('maps duplicate key errors to field-specific messages', async () => {
      User.findOne.mockResolvedValue(null);
      User.create.mockRejectedValue({ code: 11000, keyPattern: { email: 1 } });

      await expect(authService.register({ name: 'User', email: 'test@example.com', password: 'secret' }))
        .rejects.toThrow('email already registered');
    });

    it('joins mongoose validation errors into one message', async () => {
      User.findOne.mockResolvedValue(null);
      User.create.mockRejectedValue({
        name: 'ValidationError',
        errors: {
          email: { message: 'Invalid email' },
          password: { message: 'Password too short' }
        }
      });

      await expect(authService.register({ name: 'User', email: 'bad', password: '123' }))
        .rejects.toThrow('Invalid email, Password too short');
    });
  });

  describe('login', () => {
    it('logs in a valid user and updates lastLogin', async () => {
      const save = jest.fn().mockResolvedValue();
      const toJSON = jest.fn().mockReturnValue({ _id: 'user-1', email: 'test@example.com' });
      const comparePassword = jest.fn().mockResolvedValue(true);
      const user = { _id: 'user-1', role: 'admin', comparePassword, save, toJSON };
      const select = jest.fn().mockResolvedValue(user);
      User.findOne.mockReturnValue({ select });
      generateToken.mockReturnValue('jwt-token');

      const result = await authService.login('test@example.com', 'secret123');

      expect(User.findOne).toHaveBeenCalledWith({ email: 'test@example.com' });
      expect(select).toHaveBeenCalledWith('+password');
      expect(comparePassword).toHaveBeenCalledWith('secret123');
      expect(save).toHaveBeenCalled();
      expect(result).toEqual({
        token: 'jwt-token',
        user: { _id: 'user-1', email: 'test@example.com' }
      });
    });

    it('throws for unknown users', async () => {
      User.findOne.mockReturnValue({ select: jest.fn().mockResolvedValue(null) });

      await expect(authService.login('missing@example.com', 'secret')).rejects.toThrow('Invalid credentials');
    });

    it('throws for invalid passwords', async () => {
      const user = { comparePassword: jest.fn().mockResolvedValue(false) };
      User.findOne.mockReturnValue({ select: jest.fn().mockResolvedValue(user) });

      await expect(authService.login('test@example.com', 'bad')).rejects.toThrow('Invalid credentials');
    });
  });

  describe('getUserProfile', () => {
    it('returns a found user', async () => {
      const user = { _id: 'user-1' };
      User.findById.mockResolvedValue(user);

      await expect(authService.getUserProfile('user-1')).resolves.toBe(user);
    });

    it('throws when the user does not exist', async () => {
      User.findById.mockResolvedValue(null);

      await expect(authService.getUserProfile('user-1')).rejects.toThrow('User not found');
    });
  });
});




