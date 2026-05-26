jest.mock('../../src/services/order.service', () => ({
  createOrder: jest.fn(),
  getUserOrders: jest.fn(),
  getOrderById: jest.fn(),
  updateOrderStatus: jest.fn(),
  cancelOrder: jest.fn()
}));
jest.mock('../../src/utils/response.utils', () => ({
  sendSuccess: jest.fn(),
  sendError: jest.fn(),
  sendPaginatedSuccess: jest.fn()
}));

const orderController = require('../../src/controllers/order.controller');
const orderService = require('../../src/services/order.service');
const { sendSuccess, sendError, sendPaginatedSuccess } = require('../../src/utils/response.utils');
const { createMockReq, createMockRes } = require('../test-helpers');

describe('order.controller', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('createOrder returns 201 on success', async () => {
    const req = createMockReq({ user: { userId: 'user-1' }, body: { paymentMethod: 'paypal' } });
    const res = createMockRes();
    orderService.createOrder.mockResolvedValue({ _id: 'order-1' });

    await orderController.createOrder(req, res);

    expect(orderService.createOrder).toHaveBeenCalledWith('user-1', { paymentMethod: 'paypal' });
    expect(sendSuccess).toHaveBeenCalledWith(res, 201, 'Order created successfully', { order: { _id: 'order-1' } });
  });

  it('getUserOrders parses pagination and returns paginated response', async () => {
    const req = createMockReq({ user: { userId: 'user-1' }, query: { page: '3', limit: '2' } });
    const res = createMockRes();
    orderService.getUserOrders.mockResolvedValue({
      orders: [{ _id: 'order-1' }],
      pagination: { total: 1, page: 3, limit: 2, pages: 1 }
    });

    await orderController.getUserOrders(req, res);

    expect(orderService.getUserOrders).toHaveBeenCalledWith('user-1', { page: 3, limit: 2 });
    expect(sendPaginatedSuccess).toHaveBeenCalledWith(res, 200, 'Orders retrieved', [{ _id: 'order-1' }], { total: 1, page: 3, limit: 2, pages: 1 });
  });

  it('getOrderById maps authorization errors to 403', async () => {
    const req = createMockReq({ user: { userId: 'user-1' }, params: { id: 'order-1' } });
    const res = createMockRes();
    orderService.getOrderById.mockRejectedValue(new Error('Not authorized to access this order'));

    await orderController.getOrderById(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 403, 'Not authorized to access this order');
  });

  it('getOrderById maps missing order to 404', async () => {
    const req = createMockReq({ user: { userId: 'user-1' }, params: { id: 'order-1' } });
    const res = createMockRes();
    orderService.getOrderById.mockRejectedValue(new Error('Order not found'));

    await orderController.getOrderById(req, res);

    expect(sendError).toHaveBeenCalledWith(res, 404, 'Order not found');
  });

  it('updateOrderStatus returns success', async () => {
    const req = createMockReq({ params: { id: 'order-1' }, body: { orderStatus: 'shipped', trackingNumber: 'TRACK-1' } });
    const res = createMockRes();
    orderService.updateOrderStatus.mockResolvedValue({ _id: 'order-1' });

    await orderController.updateOrderStatus(req, res);

    expect(orderService.updateOrderStatus).toHaveBeenCalledWith('order-1', 'shipped', 'TRACK-1');
    expect(sendSuccess).toHaveBeenCalledWith(res, 200, 'Order status updated', { order: { _id: 'order-1' } });
  });

  it('cancelOrder maps authorization and business rule failures', async () => {
    const req = createMockReq({ user: { userId: 'user-1' }, params: { id: 'order-1' } });
    const res = createMockRes();
    orderService.cancelOrder.mockRejectedValueOnce(new Error('Not authorized'));

    await orderController.cancelOrder(req, res);
    expect(sendError).toHaveBeenCalledWith(res, 403, 'Not authorized');

    orderService.cancelOrder.mockRejectedValueOnce(new Error('Cannot cancel this order'));
    await orderController.cancelOrder(req, res);
    expect(sendError).toHaveBeenCalledWith(res, 400, 'Cannot cancel this order');
  });
});




