const {
  sendSuccess,
  sendError,
  sendPaginatedSuccess
} = require('../../src/utils/response.utils');
const { createMockRes } = require('../test-helpers');

describe('response.utils', () => {
  it('sendSuccess returns standard success payload', () => {
    const res = createMockRes();

    sendSuccess(res, 201, 'Created', { id: '1' });

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: 'Created',
      data: { id: '1' }
    });
  });

  it('sendError omits errors when not provided', () => {
    const res = createMockRes();

    sendError(res, 400, 'Bad request');

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: 'Bad request'
    });
  });

  it('sendError includes validation errors when provided', () => {
    const res = createMockRes();

    sendError(res, 422, 'Validation failed', { email: 'Required' });

    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: 'Validation failed',
      errors: { email: 'Required' }
    });
  });

  it('sendPaginatedSuccess returns data and pagination', () => {
    const res = createMockRes();
    const pagination = { total: 5, page: 1, limit: 2, pages: 3 };

    sendPaginatedSuccess(res, 200, 'Retrieved', [{ id: '1' }], pagination);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: 'Retrieved',
      data: [{ id: '1' }],
      pagination
    });
  });
});




