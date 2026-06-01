jest.mock('../../src/utils/jwt.utils', () => ({
  verifyToken: jest.fn()
}));
jest.mock('../../src/utils/response.utils', () => ({
  sendError: jest.fn()
}));

const authMiddleware = require('../../src/middleware/auth.middleware');
const { verifyToken } = require('../../src/utils/jwt.utils');
const { sendError } = require('../../src/utils/response.utils');
const { createMockReq, createMockRes } = require('../test-helpers');

describe('auth.middleware', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns 401 when token is missing', () => {
    const req = createMockReq({ headers: {} });
    const res = createMockRes();
    const next = jest.fn();

    authMiddleware(req, res, next);

    expect(sendError).toHaveBeenCalledWith(res, 401, 'No token provided');
    expect(next).not.toHaveBeenCalled();
  });

  it('attaches decoded user and calls next for valid token', () => {
    const req = createMockReq({ headers: { authorization: 'Bearer token-123' } });
    const res = createMockRes();
    const next = jest.fn();
    verifyToken.mockReturnValue({ userId: 'user-1', role: 'user' });

    authMiddleware(req, res, next);

    expect(verifyToken).toHaveBeenCalledWith('token-123');
    expect(req.user).toEqual({ userId: 'user-1', role: 'user' });
    expect(next).toHaveBeenCalled();
  });

  it('returns 401 when token verification fails', () => {
    const req = createMockReq({ headers: { authorization: 'Bearer bad-token' } });
    const res = createMockRes();
    const next = jest.fn();
    verifyToken.mockImplementation(() => {
      throw new Error('Invalid or expired token');
    });

    authMiddleware(req, res, next);

    expect(sendError).toHaveBeenCalledWith(res, 401, 'Invalid or expired token');
    expect(next).not.toHaveBeenCalled();
  });
});




