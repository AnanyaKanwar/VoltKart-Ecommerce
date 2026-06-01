const { validateRegister, validateLogin } = require('../../src/validations/auth.validation');

describe('auth.validation', () => {
  describe('validateRegister', () => {
    it('returns valid for a complete payload', () => {
      const result = validateRegister({
        name: 'Test User',
        email: 'test@example.com',
        password: 'secret1',
        confirmPassword: 'secret1'
      });

      expect(result).toEqual({ isValid: true, errors: {} });
    });

    it('returns all expected validation errors', () => {
      const result = validateRegister({
        name: ' ',
        email: 'bad-email',
        password: '123',
        confirmPassword: '456'
      });

      expect(result.isValid).toBe(false);
      expect(result.errors).toEqual({
        name: 'Name is required',
        email: 'Valid email is required',
        password: 'Password must be at least 6 characters',
        confirmPassword: 'Passwords do not match'
      });
    });
  });

  describe('validateLogin', () => {
    it('returns valid for complete credentials', () => {
      expect(validateLogin({ email: 'test@example.com', password: 'secret' })).toEqual({
        isValid: true,
        errors: {}
      });
    });

    it('returns errors when credentials are missing', () => {
      expect(validateLogin({})).toEqual({
        isValid: false,
        errors: {
          email: 'Email is required',
          password: 'Password is required'
        }
      });
    });
  });
});




