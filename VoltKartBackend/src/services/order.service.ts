const Order = require('../models/order.model');
const Cart = require('../models/cart.model');

class OrderService {
  /**
   * Create order from cart
   */
  async createOrder(userId, orderData) {
    const { shippingAddress, paymentMethod } = orderData;

    // Get user's cart
    const cart = await Cart.findOne({ userId }).populate('items.productId');
    if (!cart || cart.items.length === 0) {
      throw new Error('Cart is empty');
    }

    // Calculate totals
    const subtotal = cart.totalPrice;
    const tax = subtotal * 0.08;
    const shippingCost = subtotal > 100 ? 0 : 10;
    const totalAmount = subtotal + tax + shippingCost;

    // Create order
    const order = await Order.create({
      userId,
      items: cart.items.map(item => ({
        productId: item.productId._id,
        quantity: item.quantity,
        price: item.price
      })),
      shippingAddress,
      paymentMethod,
      subtotal,
      tax,
      shippingCost,
      totalAmount,
      paymentStatus: 'pending',
      orderStatus: 'pending'
    });

    // Clear cart
    await Cart.findOneAndUpdate({ userId }, { items: [] });

    return order;
  }

  /**
   * Get user orders
   */
  async getUserOrders(userId, pagination) {
    const { page = 1, limit = 10 } = pagination;
    const skip = (page - 1) * limit;

    const orders = await Order.find({ userId })
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Order.countDocuments({ userId });

    return {
      orders,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Get order by ID
   */
  async getOrderById(orderId, userId) {
    const order = await Order.findById(orderId).populate('items.productId');
    if (!order) {
      throw new Error('Order not found');
    }

    if (order.userId.toString() !== userId) {
      throw new Error('Not authorized to access this order');
    }

    return order;
  }

  /**
   * Update order status
   */
  async updateOrderStatus(orderId, status, trackingNumber) {
    const order = await Order.findByIdAndUpdate(
      orderId,
      { orderStatus: status, trackingNumber },
      { new: true }
    );

    if (!order) {
      throw new Error('Order not found');
    }
    return order;
  }

  /**
   * Cancel order
   */
  async cancelOrder(orderId, userId) {
    const order = await Order.findById(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    if (order.userId.toString() !== userId) {
      throw new Error('Not authorized');
    }

    if (['shipped', 'delivered', 'cancelled'].includes(order.orderStatus)) {
      throw new Error('Cannot cancel this order');
    }

    order.orderStatus = 'cancelled';
    await order.save();
    return order;
  }
}

module.exports = new OrderService();
