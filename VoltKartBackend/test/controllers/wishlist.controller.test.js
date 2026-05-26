jest.mock('../../src/models/wishlist.model', () => ({
  findOne: jest.fn(),
  create: jest.fn(),
  findOneAndUpdate: jest.fn()
}));
jest.mock('../../src/models/product.model', () => ({
  findById: jest.fn()
}));
jest.mock('../../src/utils/response.utils', () => ({
  sendSuccess: jest.fn(),
  sendError: jest.fn()
}));

const Wishlist = require('../../src/models/wishlist.model');
const Product = require('../../src/models/product.model');
const wishlistController = require('../../src/controllers/wishlist.controller');
const { sendSuccess, sendError } = require('../../src/utils/response.utils');
const { createMockReq, createMockRes } = require('../test-helpers');

describe('wishlist.controller', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    jest.resetAllMocks();
  });

  it('getWishlist returns empty payload when wishlist does not exist', async () => {
    Wishlist.findOne.mockReturnValue({ populate: jest.fn().mockResolvedValue(null) });
    const req = createMockReq({ user: { userId: 'user-1' } });
    const res = createMockRes();

    await wishlistController.getWishlist(req, res);

    expect(sendSuccess).toHaveBeenCalledWith(res, 200, 'Wishlist is empty', {
      wishlist: { items: [], totalItems: 0 }
    });
  });

  it('addToWishlist validates productId', async () => {
    const req = createMockReq({ body: {}, user: { userId: 'user-1' } });
    const res = createMockRes();

    await wishlistController.addToWishlist(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 400, 'productId is required');
  });

  it('addToWishlist returns 404 when product is missing', async () => {
    Product.findById.mockResolvedValue(null);
    const req = createMockReq({ body: { productId: 'product-1' }, user: { userId: 'user-1' } });
    const res = createMockRes();

    await wishlistController.addToWishlist(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 404, 'Product not found');
  });

  it('addToWishlist creates a new wishlist when needed', async () => {
    const wishlist = { populate: jest.fn().mockResolvedValue({ _id: 'wishlist-1' }) };
    Product.findById.mockResolvedValue({ _id: 'product-1' });
    Wishlist.findOne.mockResolvedValue(null);
    Wishlist.create.mockResolvedValue(wishlist);
    const req = createMockReq({ body: { productId: 'product-1' }, user: { userId: 'user-1' } });
    const res = createMockRes();

    await wishlistController.addToWishlist(req, res);

    expect(Wishlist.create).toHaveBeenCalledWith({ userId: 'user-1', items: [{ productId: 'product-1' }] });
    expect(sendSuccess).toHaveBeenCalledWith(res, 201, 'Item added to wishlist', { wishlist });
  });

  it('addToWishlist returns already-in-wishlist response when duplicate', async () => {
    Product.findById.mockResolvedValue({ _id: 'product-1' });
    Wishlist.findOne.mockResolvedValue({ items: [{ productId: { toString: () => 'product-1' } }] });
    const req = createMockReq({ body: { productId: 'product-1' }, user: { userId: 'user-1' } });
    const res = createMockRes();

    await wishlistController.addToWishlist(req, res);

    expect(sendSuccess).toHaveBeenCalledWith(res, 200, 'Already in wishlist', {
      wishlist: { items: [{ productId: { toString: expect.any(Function) } }] }
    });
  });

  it('removeFromWishlist returns 404 when wishlist is missing', async () => {
    Wishlist.findOne.mockResolvedValue(null);
    const req = createMockReq({ params: { productId: 'product-1' }, user: { userId: 'user-1' } });
    const res = createMockRes();

    await wishlistController.removeFromWishlist(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 404, 'Wishlist not found');
  });

  it('clearWishlist returns 404 when wishlist does not exist', async () => {
    Wishlist.findOneAndUpdate.mockResolvedValue(null);
    const req = createMockReq({ user: { userId: 'user-1' } });
    const res = createMockRes();

    await wishlistController.clearWishlist(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 404, 'Wishlist not found');
  });

  it('isInWishlist returns false when wishlist is missing', async () => {
    Wishlist.findOne.mockResolvedValue(null);
    const req = createMockReq({ params: { productId: 'product-1' }, user: { userId: 'user-1' } });
    const res = createMockRes();

    await wishlistController.isInWishlist(req, res);

    expect(sendSuccess).toHaveBeenCalledWith(res, 200, 'Not in wishlist', { isInWishlist: false });
  });
});




