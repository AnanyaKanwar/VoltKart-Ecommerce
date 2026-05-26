const categoryService = require('../services/category.service');
const { sendSuccess, sendError } = require('../utils/response.utils');

class CategoryController {
  async getAllCategories(req, res, next) {
    try {
      const categories = await categoryService.getAllCategories();
      sendSuccess(res, 200, 'Categories retrieved', { categories });
    } catch (error) {
      sendError(res, 500, error.message);
    }
  }

  async getCategoryById(req, res, next) {
    try {
      const category = await categoryService.getCategoryByIdOrSlug(req.params.id);
      sendSuccess(res, 200, 'Category retrieved', { category });
    } catch (error) {
      sendError(res, 404, error.message);
    }
  }

  async createCategory(req, res, next) {
    try {
      const category = await categoryService.createCategory(req.body);
      sendSuccess(res, 201, 'Category created', { category });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  async updateCategory(req, res, next) {
    try {
      const category = await categoryService.updateCategory(req.params.id, req.body);
      sendSuccess(res, 200, 'Category updated', { category });
    } catch (error) {
      const statusCode = error.message === 'Category not found' ? 404 : 400;
      sendError(res, statusCode, error.message);
    }
  }

  async deleteCategory(req, res, next) {
    try {
      await categoryService.deleteCategory(req.params.id);
      sendSuccess(res, 200, 'Category deleted');
    } catch (error) {
      const statusCode = error.message === 'Category not found' ? 404 : 400;
      sendError(res, statusCode, error.message);
    }
  }
}

module.exports = new CategoryController();