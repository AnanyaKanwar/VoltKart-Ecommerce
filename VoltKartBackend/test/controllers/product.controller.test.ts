jest.mock('../../src/services/product.service', () => ({
  getAllProducts: jest.fn(),
  getFeaturedProducts: jest.fn(),
  getProductById: jest.fn(),
  getProductsByCategory: jest.fn(),
  createProduct: jest.fn(),
  updateProduct: jest.fn(),
  deleteProduct: jest.fn()
}));
jest.mock('../../src/utils/response.utils', () => ({
  sendSuccess: jest.fn(),
  sendError: jest.fn(),
  sendPaginatedSuccess: jest.fn()
}));

const productController = require('../../src/controllers/product.controller');
const productService = require('../../src/services/product.service');
const { sendSuccess, sendError, sendPaginatedSuccess } = require('../../src/utils/response.utils');
const { createMockReq, createMockRes } = require('../test-helpers');

describe('product.controller', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('getAllProducts parses query params and returns paginated data', async () => {
    const req = createMockReq({ query: { page: '2', limit: '5', category: 'phones', sortBy: 'price', order: 'asc' } });
    const res = createMockRes();
    productService.getAllProducts.mockResolvedValue({
      products: [{ _id: 'product-1' }],
      pagination: { total: 1, page: 2, limit: 5, pages: 1 }
    });

    await productController.getAllProducts(req, res);

    expect(productService.getAllProducts).toHaveBeenCalledWith({
      category: 'phones',
      search: undefined,
      sortBy: 'price',
      order: 'asc',
      page: 2,
      limit: 5
    });
    expect(sendPaginatedSuccess).toHaveBeenCalledWith(res, 200, 'Products retrieved', [{ _id: 'product-1' }], { total: 1, page: 2, limit: 5, pages: 1 });
  });

  it('getFeaturedProducts returns success payload', async () => {
    const res = createMockRes();
    productService.getFeaturedProducts.mockResolvedValue([{ _id: 'product-1' }]);

    await productController.getFeaturedProducts(createMockReq(), res);

    expect(sendSuccess).toHaveBeenCalledWith(res, 200, 'Featured products retrieved', { products: [{ _id: 'product-1' }] });
  });

  it('getProductById maps missing products to 404', async () => {
    const req = createMockReq({ params: { id: 'product-1' } });
    const res = createMockRes();
    productService.getProductById.mockRejectedValue(new Error('Product not found'));

    await productController.getProductById(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 404, 'Product not found');
  });

  it('getProductsByCategory returns paginated data', async () => {
    const req = createMockReq({ params: { categoryId: 'phones' }, query: { page: '1', limit: '4' } });
    const res = createMockRes();
    productService.getProductsByCategory.mockResolvedValue({
      products: [{ _id: 'product-1' }],
      pagination: { total: 1, page: 1, limit: 4, pages: 1 }
    });

    await productController.getProductsByCategory(req, res);

    expect(productService.getProductsByCategory).toHaveBeenCalledWith('phones', { page: 1, limit: 4 });
    expect(sendPaginatedSuccess).toHaveBeenCalled();
  });

  it('createProduct returns 201 on success', async () => {
    const req = createMockReq({ body: { name: 'Speaker' } });
    const res = createMockRes();
    productService.createProduct.mockResolvedValue({ _id: 'product-1' });

    await productController.createProduct(req, res);

    expect(sendSuccess).toHaveBeenCalledWith(res, 201, 'Product created', { product: { _id: 'product-1' } });
  });

  it('updateProduct returns 400 on service errors', async () => {
    const req = createMockReq({ params: { id: 'product-1' }, body: { name: 'Updated' } });
    const res = createMockRes();
    productService.updateProduct.mockRejectedValue(new Error('Validation failed'));

    await productController.updateProduct(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 400, 'Validation failed');
  });

  it('deleteProduct returns success and handles missing products', async () => {
    const req = createMockReq({ params: { id: 'product-1' } });
    const res = createMockRes();
    productService.deleteProduct.mockResolvedValue(undefined);

    await productController.deleteProduct(req, res);
    expect(sendSuccess).toHaveBeenCalledWith(res, 200, 'Product deleted');

    productService.deleteProduct.mockRejectedValue(new Error('Product not found'));
    await productController.deleteProduct(req, res);
    expect(sendError).toHaveBeenCalledWith(res, 404, 'Product not found');
  });
});




