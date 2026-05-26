const Product = require('../models/product.model');
const Category = require('../models/category.model');
const mongoose = require('mongoose');

class ProductService {
  /**
   * Helper: Check if string is valid MongoDB ObjectId
   */
  isValidObjectId(str) {
    return mongoose.Types.ObjectId.isValid(str);
  }

  /**
   * Get all products with filtering
   */
  async getAllProducts(filters: any = {}) {
    const { category, search, sortBy = 'createdAt', order = -1, page = 1, limit = 10 } = filters;

    let query: any = {};

    // Handle category filter - support both ID and slug
    if (category) {
      if (this.isValidObjectId(category)) {
        // If it's a valid ObjectId, use it directly
        query.category = category;
      } else {
        // Otherwise, treat it as a slug and look up the category
        const categoryDoc = await Category.findOne({ slug: category.toLowerCase() });
        if (categoryDoc) {
          query.category = categoryDoc._id;
        } else {
          // If category not found, return empty results
          return {
            products: [],
            pagination: {
              total: 0,
              page: parseInt(page),
              limit: parseInt(limit),
              pages: 0
            }
          };
        }
      }
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const sortOrder = order === 'asc' ? 1 : -1;
    const sortObj = { [sortBy]: sortOrder };
    const skip = (page - 1) * limit;

    const products = await Product.find(query)
      .sort(sortObj)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('category');

    const total = await Product.countDocuments(query);

    return {
      products,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Get featured products
   */
  async getFeaturedProducts(limit = 10) {
    return await Product.find({ isFeatured: true }).limit(limit).populate('category');
  }

  /**
   * Get product by ID
   */
  async getProductById(productId) {
    const product = await Product.findById(productId).populate('category');
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  /**
   * Get products by category
   */
  async getProductsByCategory(categoryId, pagination) {
    const { page = 1, limit = 10 } = pagination;
    const skip = (page - 1) * limit;

    // Handle category filter - support both ID and slug
    let finalCategoryId = categoryId;
    
    if (!this.isValidObjectId(categoryId)) {
      // Treat as slug and look up the category
      const categoryDoc = await Category.findOne({ slug: categoryId.toLowerCase() });
      if (!categoryDoc) {
        throw new Error('Category not found');
      }
      finalCategoryId = categoryDoc._id;
    }

    const products = await Product.find({ category: finalCategoryId })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('category');

    const total = await Product.countDocuments({ category: finalCategoryId });

    return {
      products,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Create product
   */
  async createProduct(productData) {
    const product = await Product.create(productData);
    return await product.populate('category');
  }

  /**
   * Update product
   */
  async updateProduct(productId, updateData) {
    const product = await Product.findByIdAndUpdate(
      productId,
      updateData,
      { new: true, runValidators: true }
    ).populate('category');

    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  /**
   * Delete product
   */
  async deleteProduct(productId) {
    const product = await Product.findByIdAndDelete(productId);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }
}

module.exports = new ProductService();
