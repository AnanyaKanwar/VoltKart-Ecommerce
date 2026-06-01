jest.mock('../../src/utils/response.utils', () => ({
  sendError: jest.fn()
}));

const errorMiddleware = require('../../src/middleware/error.middleware');
const { sendError } = require('../../src/utils/response.utils');
const { createMockReq, createMockRes } = require('../test-helpers');

describe('error.middleware', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('uses the provided statusCode and message', () => {
    const error = { statusCode: 404, message: 'Missing' };
    const req = createMockReq();
    const res = createMockRes();
    const next = jest.fn();

    errorMiddleware(error, req, res, next);

    expect(sendError).toHaveBeenCalledWith(res, 404, 'Missing');
  });

  it('falls back to 500 and default message', () => {
    const req = createMockReq();
    const res = createMockRes();

    errorMiddleware({}, req, res, jest.fn());

    expect(sendError).toHaveBeenCalledWith(res, 500, 'Internal Server Error');
  });
});




