import type { NextFunction, Request, Response } from 'express';

type ValidationResult = {
  isValid: boolean;
  errors: Record<string, string>;
};

type RegisterBody = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

type LoginBody = {
  email?: string;
  password?: string;
};

type AuthRequest = Request & {
  user?: {
    userId?: string;
  };
};

const authService = require('../services/auth.service') as {
  register: (userData: RegisterBody) => Promise<unknown>;
  login: (email: string, password: string) => Promise<unknown>;
  getUserProfile: (userId: string) => Promise<unknown>;
};

const { sendSuccess, sendError } = require('../utils/response.utils') as {
  sendSuccess: (res: Response, statusCode: number, message: string, data?: unknown) => void;
  sendError: (res: Response, statusCode: number, message: string, errors?: unknown) => void;
};

const { validateRegister, validateLogin } = require('../validations/auth.validation') as {
  validateRegister: (data: RegisterBody) => ValidationResult;
  validateLogin: (data: LoginBody) => ValidationResult;
};

class AuthController {
  /**
   * Register user
   */
  async register(req: Request<unknown, unknown, RegisterBody>, res: Response, next: NextFunction) {
    try {
      const { isValid, errors } = validateRegister(req.body);
      if (!isValid) {
        return sendError(res, 400, 'Validation failed', errors);
      }

      const result = await authService.register(req.body);
      sendSuccess(res, 201, 'User registered successfully', result);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Registration failed';
      sendError(res, 400, message);
    }
  }

  /**
   * Login user
   */
  async login(req: Request<unknown, unknown, LoginBody>, res: Response, next: NextFunction) {
    try {
      const { isValid, errors } = validateLogin(req.body);
      if (!isValid) {
        return sendError(res, 400, 'Validation failed', errors);
      }

      const { email, password } = req.body;
      if (!email || !password) {
        return sendError(res, 400, 'Validation failed', {
          email: !email ? 'Email is required' : undefined,
          password: !password ? 'Password is required' : undefined
        });
      }
      const result = await authService.login(email, password);
      sendSuccess(res, 200, 'Login successful', result);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Login failed';
      sendError(res, 401, message);
    }
  }

  /**
   * Get user profile
   */
  async getProfile(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user?.userId) {
        return sendError(res, 401, 'Unauthorized');
      }
      const user = await authService.getUserProfile(req.user.userId);
      sendSuccess(res, 200, 'Profile retrieved', { user });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Profile not found';
      sendError(res, 404, message);
    }
  }

  /**
   * Logout
   */
  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      sendSuccess(res, 200, 'Logout successful. Please remove token from client.');
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Logout failed';
      sendError(res, 400, message);
    }
  }
}

module.exports = new AuthController();
