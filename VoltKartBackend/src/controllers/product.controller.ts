const productService = require('../services/product.service');
const { sendSuccess, sendError, sendPaginatedSuccess } = require('../utils/response.utils');

class ProductController {
  /**
   * Get all products
   */
  async getAllProducts(req, res, next) {
    try {
      const { category, search, sortBy, order, page, limit } = req.query;
      const result = await productService.getAllProducts({
        category,
        search,
        sortBy,
        order,
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10
      });

      sendPaginatedSuccess(res, 200, 'Products retrieved', result.products, result.pagination);
    } catch (error) {
      sendError(res, 500, error.message);
    }
  }

  /**
   * Get featured products
   */
  async getFeaturedProducts(req, res, next) {
    try {
      const products = await productService.getFeaturedProducts();
      sendSuccess(res, 200, 'Featured products retrieved', { products });
    } catch (error) {
      sendError(res, 500, error.message);
    }
  }

  /**
   * Get product by ID
   */
  async getProductById(req, res, next) {
    try {
      const product = await productService.getProductById(req.params.id);
      sendSuccess(res, 200, 'Product retrieved', { product });
    } catch (error) {
      sendError(res, 404, error.message);
    }
  }

  /**
   * Get products by category
   */
  async getProductsByCategory(req, res, next) {
    try {
      const { page, limit } = req.query;
      const result = await productService.getProductsByCategory(req.params.categoryId, {
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10
      });

      sendPaginatedSuccess(res, 200, 'Products retrieved', result.products, result.pagination);
    } catch (error) {
      sendError(res, 500, error.message);
    }
  }

  /**
   * Create product
   */
  async createProduct(req, res, next) {
    try {
      const product = await productService.createProduct(req.body);
      sendSuccess(res, 201, 'Product created', { product });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  /**
   * Update product
   */
  async updateProduct(req, res, next) {
    try {
      const product = await productService.updateProduct(req.params.id, req.body);
      sendSuccess(res, 200, 'Product updated', { product });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  /**
   * Delete product
   */
  async deleteProduct(req, res, next) {
    try {
      await productService.deleteProduct(req.params.id);
      sendSuccess(res, 200, 'Product deleted');
    } catch (error) {
      sendError(res, 404, error.message);
    }
  }
}

module.exports = new ProductController();
