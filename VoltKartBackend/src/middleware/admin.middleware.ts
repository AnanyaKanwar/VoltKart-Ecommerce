const { sendError } = require('../utils/response.utils');

/**
 * Admin Authorization Middleware
 */
const adminMiddleware = (req, res, next) => {
  if (!req.user) {
    return sendError(res, 401, 'User not authenticated');
  }

  if (req.user.role !== 'admin') {
    return sendError(res, 403, 'Access denied. Admin privileges required');
  }

  next();
};

module.exports = adminMiddleware;
