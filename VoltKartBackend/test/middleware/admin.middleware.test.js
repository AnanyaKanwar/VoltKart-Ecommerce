jest.mock('../../src/utils/response.utils', () => ({
  sendError: jest.fn()
}));

const adminMiddleware = require('../../src/middleware/admin.middleware');
const { sendError } = require('../../src/utils/response.utils');
const { createMockReq, createMockRes } = require('../test-helpers');

describe('admin.middleware', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns 401 when user is missing', () => {
    const req = createMockReq({ user: undefined });
    const res = createMockRes();
    const next = jest.fn();

    adminMiddleware(req, res, next);

    expect(sendError).toHaveBeenCalledWith(res, 401, 'User not authenticated');
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 403 for non-admin users', () => {
    const req = createMockReq({ user: { role: 'user' } });
    const res = createMockRes();
    const next = jest.fn();

    adminMiddleware(req, res, next);

    expect(sendError).toHaveBeenCalledWith(res, 403, 'Access denied. Admin privileges required');
    expect(next).not.toHaveBeenCalled();
  });

  it('calls next for admins', () => {
    const req = createMockReq({ user: { role: 'admin' } });
    const res = createMockRes();
    const next = jest.fn();

    adminMiddleware(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(sendError).not.toHaveBeenCalled();
  });
});




