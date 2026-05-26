const mongoose = require('mongoose');
const Category = require('../models/category.model');
const Product = require('../models/product.model');

class CategoryService {
  slugify(value) {
    return String(value || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  async getAllCategories() {
    return await Category.find({ isActive: true }).sort({ name: 1 });
  }

  async getCategoryByIdOrSlug(categoryIdOrSlug) {
    let category = null;

    if (mongoose.Types.ObjectId.isValid(categoryIdOrSlug)) {
      category = await Category.findById(categoryIdOrSlug);
    }

    if (!category) {
      category = await Category.findOne({ slug: categoryIdOrSlug.toLowerCase() });
    }

    if (!category || !category.isActive) {
      throw new Error('Category not found');
    }

    return category;
  }

  async createCategory(categoryData) {
    const { name, description, image, icon, isActive = true } = categoryData;

    if (!name || !String(name).trim()) {
      throw new Error('Category name is required');
    }

    const normalizedName = String(name).trim();
    const slug = this.slugify(categoryData.slug || normalizedName);

    const existing = await Category.findOne({
      $or: [
        { name: normalizedName },
        { slug }
      ]
    });

    if (existing) {
      throw new Error('Category name or slug already exists');
    }

    return await Category.create({
      name: normalizedName,
      slug,
      description,
      image,
      icon,
      isActive
    });
  }

  async updateCategory(categoryId, updateData) {
    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
      throw new Error('Invalid category id');
    }

    const category = await Category.findById(categoryId);
    if (!category) {
      throw new Error('Category not found');
    }

    const nextName = updateData.name ? String(updateData.name).trim() : category.name;
    const nextSlug = this.slugify(updateData.slug || nextName);

    const duplicate = await Category.findOne({
      _id: { $ne: categoryId },
      $or: [
        { name: nextName },
        { slug: nextSlug }
      ]
    });

    if (duplicate) {
      throw new Error('Category name or slug already exists');
    }

    category.name = nextName;
    category.slug = nextSlug;

    if (updateData.description !== undefined) category.description = updateData.description;
    if (updateData.image !== undefined) category.image = updateData.image;
    if (updateData.icon !== undefined) category.icon = updateData.icon;
    if (updateData.isActive !== undefined) category.isActive = updateData.isActive;

    await category.save();
    return category;
  }

  async deleteCategory(categoryId) {
    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
      throw new Error('Invalid category id');
    }

    const category = await Category.findById(categoryId);
    if (!category) {
      throw new Error('Category not found');
    }

    const linkedProducts = await Product.countDocuments({ category: categoryId });
    if (linkedProducts > 0) {
      throw new Error('Cannot delete category with existing products');
    }

    await Category.findByIdAndDelete(categoryId);
  }
}

module.exports = new CategoryService();