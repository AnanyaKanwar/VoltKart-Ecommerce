jest.mock('../../src/services/auth.service', () => ({
  register: jest.fn(),
  login: jest.fn(),
  getUserProfile: jest.fn()
}));
jest.mock('../../src/utils/response.utils', () => ({
  sendSuccess: jest.fn(),
  sendError: jest.fn()
}));
jest.mock('../../src/validations/auth.validation', () => ({
  validateRegister: jest.fn(),
  validateLogin: jest.fn()
}));

const authController = require('../../src/controllers/auth.controller');
const authService = require('../../src/services/auth.service');
const { sendSuccess, sendError } = require('../../src/utils/response.utils');
const { validateRegister, validateLogin } = require('../../src/validations/auth.validation');
const { createMockReq, createMockRes } = require('../test-helpers');

describe('auth.controller', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('register returns validation errors before calling service', async () => {
    const req = createMockReq({ body: {} });
    const res = createMockRes();
    validateRegister.mockReturnValue({ isValid: false, errors: { email: 'Required' } });

    await authController.register(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 400, 'Validation failed', { email: 'Required' });
    expect(authService.register).not.toHaveBeenCalled();
  });

  it('register returns success for valid payload', async () => {
    const req = createMockReq({ body: { email: 'test@example.com' } });
    const res = createMockRes();
    validateRegister.mockReturnValue({ isValid: true, errors: {} });
    authService.register.mockResolvedValue({ token: 'token' });

    await authController.register(req, res);

    expect(authService.register).toHaveBeenCalledWith(req.body);
    expect(sendSuccess).toHaveBeenCalledWith(res, 201, 'User registered successfully', { token: 'token' });
  });

  it('register maps service errors to 400', async () => {
    const req = createMockReq({ body: { email: 'taken@example.com' } });
    const res = createMockRes();
    validateRegister.mockReturnValue({ isValid: true, errors: {} });
    authService.register.mockRejectedValue(new Error('Email already registered'));

    await authController.register(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 400, 'Email already registered');
  });

  it('login returns validation errors before service call', async () => {
    const req = createMockReq({ body: {} });
    const res = createMockRes();
    validateLogin.mockReturnValue({ isValid: false, errors: { password: 'Required' } });

    await authController.login(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 400, 'Validation failed', { password: 'Required' });
  });

  it('login returns success payload', async () => {
    const req = createMockReq({ body: { email: 'test@example.com', password: 'secret' } });
    const res = createMockRes();
    validateLogin.mockReturnValue({ isValid: true, errors: {} });
    authService.login.mockResolvedValue({ token: 'token' });

    await authController.login(req, res);

    expect(authService.login).toHaveBeenCalledWith('test@example.com', 'secret');
    expect(sendSuccess).toHaveBeenCalledWith(res, 200, 'Login successful', { token: 'token' });
  });

  it('login maps auth failures to 401', async () => {
    const req = createMockReq({ body: { email: 'test@example.com', password: 'bad' } });
    const res = createMockRes();
    validateLogin.mockReturnValue({ isValid: true, errors: {} });
    authService.login.mockRejectedValue(new Error('Invalid credentials'));

    await authController.login(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 401, 'Invalid credentials');
  });

  it('getProfile returns user data', async () => {
    const req = createMockReq({ user: { userId: 'user-1' } });
    const res = createMockRes();
    authService.getUserProfile.mockResolvedValue({ _id: 'user-1' });

    await authController.getProfile(req, res);

    expect(sendSuccess).toHaveBeenCalledWith(res, 200, 'Profile retrieved', { user: { _id: 'user-1' } });
  });

  it('logout returns success response', async () => {
    const req = createMockReq();
    const res = createMockRes();

    await authController.logout(req, res);

    expect(sendSuccess).toHaveBeenCalledWith(res, 200, 'Logout successful. Please remove token from client.');
  });
});




