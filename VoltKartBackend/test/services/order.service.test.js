jest.mock('../../src/models/order.model', () => ({
  create: jest.fn(),
  find: jest.fn(),
  countDocuments: jest.fn(),
  findById: jest.fn(),
  findByIdAndUpdate: jest.fn()
}));
jest.mock('../../src/models/cart.model', () => ({
  findOne: jest.fn(),
  findOneAndUpdate: jest.fn()
}));

const Order = require('../../src/models/order.model');
const Cart = require('../../src/models/cart.model');
const orderService = require('../../src/services/order.service');

describe('order.service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createOrder', () => {
    it('creates an order from cart items and clears the cart', async () => {
      const cart = {
        items: [
          { productId: { _id: 'product-1' }, quantity: 2, price: 25 },
          { productId: { _id: 'product-2' }, quantity: 1, price: 50 }
        ],
        totalPrice: 100
      };
      Cart.findOne.mockReturnValue({ populate: jest.fn().mockResolvedValue(cart) });
      Order.create.mockResolvedValue({ _id: 'order-1' });

      const result = await orderService.createOrder('user-1', {
        shippingAddress: { city: 'Delhi' },
        paymentMethod: 'paypal'
      });

      expect(Order.create).toHaveBeenCalledWith(expect.objectContaining({
        userId: 'user-1',
        subtotal: 100,
        tax: 8,
        shippingCost: 10,
        totalAmount: 118,
        paymentMethod: 'paypal',
        paymentStatus: 'pending',
        orderStatus: 'pending'
      }));
      expect(Cart.findOneAndUpdate).toHaveBeenCalledWith({ userId: 'user-1' }, { items: [] });
      expect(result).toEqual({ _id: 'order-1' });
    });

    it('throws when the cart is empty', async () => {
      Cart.findOne.mockReturnValue({ populate: jest.fn().mockResolvedValue({ items: [] }) });

      await expect(orderService.createOrder('user-1', {})).rejects.toThrow('Cart is empty');
    });
  });

  it('returns paginated user orders', async () => {
    const sort = jest.fn().mockResolvedValue([{ _id: 'order-1' }]);
    const limit = jest.fn().mockReturnValue({ sort });
    const skip = jest.fn().mockReturnValue({ limit });
    Order.find.mockReturnValue({ skip });
    Order.countDocuments.mockResolvedValue(11);

    const result = await orderService.getUserOrders('user-1', { page: 2, limit: 5 });

    expect(skip).toHaveBeenCalledWith(5);
    expect(limit).toHaveBeenCalledWith(5);
    expect(sort).toHaveBeenCalledWith({ createdAt: -1 });
    expect(result).toEqual({
      orders: [{ _id: 'order-1' }],
      pagination: { total: 11, page: 2, limit: 5, pages: 3 }
    });
  });

  describe('getOrderById', () => {
    it('returns an authorized order', async () => {
      const order = { userId: { toString: () => 'user-1' } };
      Order.findById.mockReturnValue({ populate: jest.fn().mockResolvedValue(order) });

      await expect(orderService.getOrderById('order-1', 'user-1')).resolves.toBe(order);
    });

    it('throws when order is missing', async () => {
      Order.findById.mockReturnValue({ populate: jest.fn().mockResolvedValue(null) });

      await expect(orderService.getOrderById('order-1', 'user-1')).rejects.toThrow('Order not found');
    });

    it('throws when user is not authorized', async () => {
      const order = { userId: { toString: () => 'other-user' } };
      Order.findById.mockReturnValue({ populate: jest.fn().mockResolvedValue(order) });

      await expect(orderService.getOrderById('order-1', 'user-1')).rejects.toThrow('Not authorized to access this order');
    });
  });

  describe('updateOrderStatus', () => {
    it('updates and returns the order', async () => {
      Order.findByIdAndUpdate.mockResolvedValue({ _id: 'order-1', orderStatus: 'shipped' });

      const result = await orderService.updateOrderStatus('order-1', 'shipped', 'TRACK-1');

      expect(Order.findByIdAndUpdate).toHaveBeenCalledWith(
        'order-1',
        { orderStatus: 'shipped', trackingNumber: 'TRACK-1' },
        { new: true }
      );
      expect(result).toEqual({ _id: 'order-1', orderStatus: 'shipped' });
    });

    it('throws when the order is not found', async () => {
      Order.findByIdAndUpdate.mockResolvedValue(null);

      await expect(orderService.updateOrderStatus('order-1', 'shipped')).rejects.toThrow('Order not found');
    });
  });

  describe('cancelOrder', () => {
    it('cancels an allowed order', async () => {
      const save = jest.fn().mockResolvedValue();
      const order = {
        userId: { toString: () => 'user-1' },
        orderStatus: 'pending',
        save
      };
      Order.findById.mockResolvedValue(order);

      const result = await orderService.cancelOrder('order-1', 'user-1');

      expect(order.orderStatus).toBe('cancelled');
      expect(save).toHaveBeenCalled();
      expect(result).toBe(order);
    });

    it('rejects unauthorized cancellations', async () => {
      Order.findById.mockResolvedValue({ userId: { toString: () => 'other-user' } });

      await expect(orderService.cancelOrder('order-1', 'user-1')).rejects.toThrow('Not authorized');
    });

    it('rejects shipped, delivered, or cancelled orders', async () => {
      Order.findById.mockResolvedValue({
        userId: { toString: () => 'user-1' },
        orderStatus: 'shipped'
      });

      await expect(orderService.cancelOrder('order-1', 'user-1')).rejects.toThrow('Cannot cancel this order');
    });
  });
});




