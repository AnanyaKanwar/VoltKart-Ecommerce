jest.mock('../../src/models/product.model', () => ({
  find: jest.fn(),
  countDocuments: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  findByIdAndDelete: jest.fn()
}));
jest.mock('../../src/models/category.model', () => ({
  findOne: jest.fn()
}));
jest.mock('mongoose', () => ({
  Types: {
    ObjectId: {
      isValid: jest.fn()
    }
  }
}));

const Product = require('../../src/models/product.model');
const Category = require('../../src/models/category.model');
const mongoose = require('mongoose');
const productService = require('../../src/services/product.service');

describe('product.service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('uses object id categories directly in getAllProducts', async () => {
    mongoose.Types.ObjectId.isValid.mockReturnValue(true);
    const populate = jest.fn().mockResolvedValue([{ _id: 'product-1' }]);
    const limit = jest.fn().mockReturnValue({ populate });
    const skip = jest.fn().mockReturnValue({ limit });
    const sort = jest.fn().mockReturnValue({ skip });
    Product.find.mockReturnValue({ sort });
    Product.countDocuments.mockResolvedValue(1);

    const result = await productService.getAllProducts({
      category: '507f1f77bcf86cd799439011',
      page: 1,
      limit: 10,
      sortBy: 'price',
      order: 'asc'
    });

    expect(Product.find).toHaveBeenCalledWith({ category: '507f1f77bcf86cd799439011' });
    expect(sort).toHaveBeenCalledWith({ price: 1 });
    expect(result.pagination).toEqual({ total: 1, page: 1, limit: 10, pages: 1 });
  });

  it('returns empty results when slug category does not exist', async () => {
    mongoose.Types.ObjectId.isValid.mockReturnValue(false);
    Category.findOne.mockResolvedValue(null);

    const result = await productService.getAllProducts({ category: 'missing', page: 2, limit: 5 });

    expect(result).toEqual({
      products: [],
      pagination: { total: 0, page: 2, limit: 5, pages: 0 }
    });
  });

  it('builds search query and slug category lookup', async () => {
    mongoose.Types.ObjectId.isValid.mockReturnValue(false);
    Category.findOne.mockResolvedValue({ _id: 'category-1' });
    const populate = jest.fn().mockResolvedValue([{ _id: 'product-1' }]);
    const limit = jest.fn().mockReturnValue({ populate });
    const skip = jest.fn().mockReturnValue({ limit });
    const sort = jest.fn().mockReturnValue({ skip });
    Product.find.mockReturnValue({ sort });
    Product.countDocuments.mockResolvedValue(1);

    await productService.getAllProducts({ category: 'phones', search: 'speaker' });

    expect(Category.findOne).toHaveBeenCalledWith({ slug: 'phones' });
    expect(Product.find).toHaveBeenCalledWith({
      category: 'category-1',
      $or: [
        { name: { $regex: 'speaker', $options: 'i' } },
        { description: { $regex: 'speaker', $options: 'i' } }
      ]
    });
  });

  it('returns featured products with population', async () => {
    const populate = jest.fn().mockResolvedValue([{ _id: 'product-1' }]);
    const limit = jest.fn().mockReturnValue({ populate });
    Product.find.mockReturnValue({ limit });

    const result = await productService.getFeaturedProducts(3);

    expect(Product.find).toHaveBeenCalledWith({ isFeatured: true });
    expect(limit).toHaveBeenCalledWith(3);
    expect(result).toEqual([{ _id: 'product-1' }]);
  });

  it('returns a product by id or throws when missing', async () => {
    Product.findById.mockReturnValue({ populate: jest.fn().mockResolvedValue({ _id: 'product-1' }) });
    await expect(productService.getProductById('product-1')).resolves.toEqual({ _id: 'product-1' });

    Product.findById.mockReturnValue({ populate: jest.fn().mockResolvedValue(null) });
    await expect(productService.getProductById('product-2')).rejects.toThrow('Product not found');
  });

  it('gets products by slug category', async () => {
    mongoose.Types.ObjectId.isValid.mockReturnValue(false);
    Category.findOne.mockResolvedValue({ _id: 'category-1' });
    const populate = jest.fn().mockResolvedValue([{ _id: 'product-1' }]);
    const limit = jest.fn().mockReturnValue({ populate });
    const skip = jest.fn().mockReturnValue({ limit });
    Product.find.mockReturnValue({ skip });
    Product.countDocuments.mockResolvedValue(1);

    const result = await productService.getProductsByCategory('phones', { page: 1, limit: 5 });

    expect(Product.find).toHaveBeenCalledWith({ category: 'category-1' });
    expect(result.pagination).toEqual({ total: 1, page: 1, limit: 5, pages: 1 });
  });

  it('throws when category slug is missing in getProductsByCategory', async () => {
    mongoose.Types.ObjectId.isValid.mockReturnValue(false);
    Category.findOne.mockResolvedValue(null);

    await expect(productService.getProductsByCategory('missing', {})).rejects.toThrow('Category not found');
  });

  it('creates and populates a product', async () => {
    const populate = jest.fn().mockResolvedValue({ _id: 'product-1' });
    Product.create.mockResolvedValue({ populate });

    const result = await productService.createProduct({ name: 'Speaker' });

    expect(Product.create).toHaveBeenCalledWith({ name: 'Speaker' });
    expect(result).toEqual({ _id: 'product-1' });
  });

  it('updates product or throws when missing', async () => {
    const populate = jest.fn().mockResolvedValue({ _id: 'product-1' });
    Product.findByIdAndUpdate.mockReturnValue({ populate });

    await expect(productService.updateProduct('product-1', { name: 'Updated' })).resolves.toEqual({ _id: 'product-1' });

    Product.findByIdAndUpdate.mockReturnValue({ populate: jest.fn().mockResolvedValue(null) });
    await expect(productService.updateProduct('product-2', { name: 'Updated' })).rejects.toThrow('Product not found');
  });

  it('deletes product or throws when missing', async () => {
    Product.findByIdAndDelete.mockResolvedValue({ _id: 'product-1' });
    await expect(productService.deleteProduct('product-1')).resolves.toEqual({ _id: 'product-1' });

    Product.findByIdAndDelete.mockResolvedValue(null);
    await expect(productService.deleteProduct('product-2')).rejects.toThrow('Product not found');
  });
});




