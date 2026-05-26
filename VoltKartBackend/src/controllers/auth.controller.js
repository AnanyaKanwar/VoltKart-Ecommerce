const authService = require('../services/auth.service');
const { sendSuccess, sendError } = require('../utils/response.utils');
const { validateRegister, validateLogin } = require('../validations/auth.validation');

class AuthController {
  /**
   * Register user
   */
  async register(req, res, next) {
    try {
      const { isValid, errors } = validateRegister(req.body);
      if (!isValid) {
        return sendError(res, 400, 'Validation failed', errors);
      }

      const result = await authService.register(req.body);
      sendSuccess(res, 201, 'User registered successfully', result);
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  /**
   * Login user
   */
  async login(req, res, next) {
    try {
      const { isValid, errors } = validateLogin(req.body);
      if (!isValid) {
        return sendError(res, 400, 'Validation failed', errors);
      }

      const { email, password } = req.body;
      const result = await authService.login(email, password);
      sendSuccess(res, 200, 'Login successful', result);
    } catch (error) {
      sendError(res, 401, error.message);
    }
  }

  /**
   * Get user profile
   */
  async getProfile(req, res, next) {
    try {
      const user = await authService.getUserProfile(req.user.userId);
      sendSuccess(res, 200, 'Profile retrieved', { user });
    } catch (error) {
      sendError(res, 404, error.message);
    }
  }

  /**
   * Logout
   */
  async logout(req, res, next) {
    try {
      sendSuccess(res, 200, 'Logout successful. Please remove token from client.');
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }
}

module.exports = new AuthController();
