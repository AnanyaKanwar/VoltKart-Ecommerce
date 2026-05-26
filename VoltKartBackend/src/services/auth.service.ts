const User = require('../models/user.model');
const { generateToken } = require('../utils/jwt.utils');

class AuthService {
  /**
   * Register a new user
   */
  async register(userData) {
    const { name, email, password } = userData;

    // Normalize email to lowercase
    const normalizedEmail = email.toLowerCase().trim();

    // Check if user already exists
    let user = await User.findOne({ email: normalizedEmail });
    if (user) {
      throw new Error('Email already registered');
    }

    try {
      // Create new user
      user = await User.create({ 
        name: name.trim(), 
        email: normalizedEmail, 
        password 
      });

      // Generate token
      const token = generateToken(user._id, user.role);

      return {
        token,
        user: user.toJSON()
      };
    } catch (error) {
      const err = error as any;
      // Handle MongoDB E11000 duplicate key error
      if (err.code === 11000) {
        const field = Object.keys(err.keyPattern)[0];
        throw new Error(`${field} already registered`);
      }
      // Handle validation errors
      if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map((validationErr: any) => validationErr.message);
        throw new Error(messages.join(', '));
      }
      throw error;
    }
  }

  /**
   * Login user
   */
  async login(email, password) {
    // Check for user
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = generateToken(user._id, user.role);

    return {
      token,
      user: user.toJSON()
    };
  }

  /**
   * Get user profile
   */
  async getUserProfile(userId) {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }
}

module.exports = new AuthService();
