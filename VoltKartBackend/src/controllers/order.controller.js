const orderService = require('../services/order.service');
const { sendSuccess, sendError, sendPaginatedSuccess } = require('../utils/response.utils');

class OrderController {
  /**
   * Create order
   */
  async createOrder(req, res, next) {
    try {
      const order = await orderService.createOrder(req.user.userId, req.body);
      sendSuccess(res, 201, 'Order created successfully', { order });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  /**
   * Get user orders
   */
  async getUserOrders(req, res, next) {
    try {
      const { page, limit } = req.query;
      const result = await orderService.getUserOrders(req.user.userId, {
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10
      });

      sendPaginatedSuccess(res, 200, 'Orders retrieved', result.orders, result.pagination);
    } catch (error) {
      sendError(res, 500, error.message);
    }
  }

  /**
   * Get order by ID
   */
  async getOrderById(req, res, next) {
    try {
      const order = await orderService.getOrderById(req.params.id, req.user.userId);
      sendSuccess(res, 200, 'Order retrieved', { order });
    } catch (error) {
      sendError(res, error.message.includes('Not authorized') ? 403 : 404, error.message);
    }
  }

  /**
   * Update order status
   */
  async updateOrderStatus(req, res, next) {
    try {
      const { orderStatus, trackingNumber } = req.body;
      const order = await orderService.updateOrderStatus(req.params.id, orderStatus, trackingNumber);
      sendSuccess(res, 200, 'Order status updated', { order });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  /**
   * Cancel order
   */
  async cancelOrder(req, res, next) {
    try {
      const order = await orderService.cancelOrder(req.params.id, req.user.userId);
      sendSuccess(res, 200, 'Order cancelled', { order });
    } catch (error) {
      sendError(res, error.message.includes('Not authorized') ? 403 : 400, error.message);
    }
  }
}

module.exports = new OrderController();
