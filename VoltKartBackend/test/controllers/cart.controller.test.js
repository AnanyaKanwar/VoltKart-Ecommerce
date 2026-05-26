jest.mock('../../src/models/cart.model', () => ({
  findOne: jest.fn(),
  create: jest.fn(),
  findOneAndUpdate: jest.fn()
}));
jest.mock('../../src/models/product.model', () => ({
  findById: jest.fn(),
  find: jest.fn()
}));
jest.mock('../../src/utils/response.utils', () => ({
  sendSuccess: jest.fn(),
  sendError: jest.fn()
}));

const Cart = require('../../src/models/cart.model');
const Product = require('../../src/models/product.model');
const cartController = require('../../src/controllers/cart.controller');
const { sendSuccess, sendError } = require('../../src/utils/response.utils');
const { createMockReq, createMockRes } = require('../test-helpers');

describe('cart.controller', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    jest.resetAllMocks();
  });

  it('getCart returns empty cart when none exists', async () => {
    Cart.findOne.mockReturnValue({ populate: jest.fn().mockResolvedValue(null) });
    const req = createMockReq({ user: { userId: 'user-1' } });
    const res = createMockRes();

    await cartController.getCart(req, res);

    expect(sendSuccess).toHaveBeenCalledWith(res, 200, 'Cart is empty', {
      cart: { items: [], totalItems: 0, totalPrice: 0 }
    });
  });

  it('addToCart validates required fields', async () => {
    const req = createMockReq({ user: { userId: 'user-1' }, body: { quantity: 1 } });
    const res = createMockRes();

    await cartController.addToCart(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 400, 'productId and quantity are required');
  });

  it('addToCart returns 404 when product does not exist', async () => {
    Product.findById.mockResolvedValue(null);
    Product.find.mockReturnValue({ limit: jest.fn().mockReturnValue({ select: jest.fn() }) });
    const req = createMockReq({ user: { userId: 'user-1' }, body: { productId: 'product-1', quantity: 1 } });
    const res = createMockRes();

    await cartController.addToCart(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 404, 'Product not found');
  });

  it('addToCart creates a new cart when none exists', async () => {
    const populatedCart = { _id: 'cart-1' };
    const createdCart = { populate: jest.fn().mockResolvedValue(populatedCart) };
    Product.findById.mockResolvedValue({ price: 50, _id: 'product-1' });
    Cart.findOne.mockResolvedValue(null);
    Cart.create.mockResolvedValue(createdCart);
    const req = createMockReq({ user: { userId: 'user-1' }, body: { productId: 'product-1', quantity: 2 } });
    const res = createMockRes();

    await cartController.addToCart(req, res);

    expect(Cart.create).toHaveBeenCalledWith({
      userId: 'user-1',
      items: [{ productId: 'product-1', quantity: 2, price: 50 }]
    });
    expect(createdCart.populate).toHaveBeenCalledWith('items.productId');
    expect(sendSuccess).toHaveBeenCalledWith(res, 201, 'Item added to cart', { cart: createdCart });
  });

  it('addToCart updates existing cart items', async () => {
    const save = jest.fn().mockResolvedValue();
    const populate = jest.fn().mockResolvedValue();
    const cart = {
      items: [{ productId: { toString: () => 'product-1' }, quantity: 1 }],
      save,
      populate
    };
    Product.findById.mockResolvedValue({ price: 20, _id: 'product-1' });
    Cart.findOne.mockResolvedValue(cart);
    const req = createMockReq({ user: { userId: 'user-1' }, body: { productId: 'product-1', quantity: 2 } });
    const res = createMockRes();

    await cartController.addToCart(req, res);

    expect(cart.items[0].quantity).toBe(3);
    expect(save).toHaveBeenCalled();
    expect(sendSuccess).toHaveBeenCalledWith(res, 201, 'Item added to cart', { cart });
  });

  it('updateCartItem delegates to removeFromCart when quantity is zero', async () => {
    const req = createMockReq({ params: { productId: 'product-1' }, body: { quantity: 0 }, user: { userId: 'user-1' } });
    const res = createMockRes();
    const removeSpy = jest.spyOn(cartController, 'removeFromCart').mockResolvedValue();

    await cartController.updateCartItem(req, res);

    expect(removeSpy).toHaveBeenCalledWith(req, res);
  });

  it('removeFromCart returns 404 when cart is missing', async () => {
    Cart.findOne.mockResolvedValue(null);
    const req = createMockReq({ params: { productId: 'product-1' }, user: { userId: 'user-1' } });
    const res = createMockRes();

    await cartController.removeFromCart(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 404, 'Cart not found');
  });

  it('clearCart returns 404 when cart does not exist', async () => {
    Cart.findOneAndUpdate.mockResolvedValue(null);
    const req = createMockReq({ user: { userId: 'user-1' } });
    const res = createMockRes();

    await cartController.clearCart(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 404, 'Cart not found');
  });
});




