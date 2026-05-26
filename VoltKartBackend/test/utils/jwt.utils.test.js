jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(),
  verify: jest.fn(),
  decode: jest.fn()
}));

const jwt = require('jsonwebtoken');
const { generateToken, verifyToken, decodeToken } = require('../../src/utils/jwt.utils');

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_this_in_production';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';

describe('jwt.utils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('generateToken signs payload with configured secret and expiry', () => {
    jwt.sign.mockReturnValue('signed-token');

    const token = generateToken('user-1', 'admin');

    expect(jwt.sign).toHaveBeenCalledWith(
      { userId: 'user-1', role: 'admin' },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRE }
    );
    expect(token).toBe('signed-token');
  });

  it('verifyToken returns decoded payload for valid tokens', () => {
    const decoded = { userId: 'user-1', role: 'user' };
    jwt.verify.mockReturnValue(decoded);

    expect(verifyToken('token')).toEqual(decoded);
  });

  it('verifyToken normalizes jwt errors', () => {
    jwt.verify.mockImplementation(() => {
      throw new Error('jwt malformed');
    });

    expect(() => verifyToken('bad-token')).toThrow('Invalid or expired token');
  });

  it('decodeToken delegates without verification', () => {
    jwt.decode.mockReturnValue({ userId: 'user-1' });

    expect(decodeToken('token')).toEqual({ userId: 'user-1' });
    expect(jwt.decode).toHaveBeenCalledWith('token');
  });
});




