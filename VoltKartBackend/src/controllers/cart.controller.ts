const Cart = require('../models/cart.model');
const Product = require('../models/product.model');
const { sendSuccess, sendError } = require('../utils/response.utils');

class CartController {
  async getCart(req, res) {
    try {
      let cart = await Cart.findOne({ userId: req.user.userId }).populate('items.productId');
      // populate-converts reference data (objectId) to actual data 
      
      if (!cart) {
        return sendSuccess(res, 200, 'Cart is empty', { cart: { items: [], totalItems: 0, totalPrice: 0 } });
      }

      sendSuccess(res, 200, 'Cart retrieved', { cart });
    } catch (error) {
      sendError(res, 500, error.message);
    }
  }

  async addToCart(req, res) {
    try {
      const { productId, quantity } = req.body;

      if (!productId || !quantity) {
        return sendError(res, 400, 'productId and quantity are required');
      }

      const product = await Product.findById(productId);
      
      if (!product) {
        return sendError(res, 404, 'Product not found');
      }

      let cart = await Cart.findOne({ userId: req.user.userId });

      if (!cart) {
        cart = await Cart.create({
          userId: req.user.userId,
          items: [{
            productId,
            quantity,
            price: product.price
          }]
        });
      } else {
        const existingItem = cart.items.find(item => item.productId.toString() === productId);
        
        if (existingItem) {
          existingItem.quantity += quantity;
        } else {
          cart.items.push({
            productId,
            quantity,
            price: product.price
          });
        }

        await cart.save();
      }

      await cart.populate('items.productId');
      sendSuccess(res, 201, 'Item added to cart', { cart });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  async updateCartItem(req, res) {
    try {
      const { productId } = req.params;
      const { quantity } = req.body;
      const userId = req.user.userId;

      if (quantity <= 0) {
        return this.removeFromCart(req, res);
      }

      const cart = await Cart.findOne({ userId });

      if (!cart) {
        return sendError(res, 404, 'Cart not found');
      }

      const item = cart.items.find(item => item.productId.toString() === productId);

      if (!item) {
        return sendError(res, 404, 'Item not found in cart');
      }

      item.quantity = quantity;
      await cart.save();
      await cart.populate('items.productId');

      sendSuccess(res, 200, 'Cart item updated', { cart });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  async removeFromCart(req, res) {
    try {
      const { productId } = req.params;
      const userId = req.user.userId;

      const cart = await Cart.findOne({ userId });

      if (!cart) {
        return sendError(res, 404, 'Cart not found');
      }

      cart.items = cart.items.filter(item => item.productId.toString() !== productId);
      await cart.save();
      await cart.populate('items.productId');

      sendSuccess(res, 200, 'Item removed from cart', { cart });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  async clearCart(req, res) {
    try {
      const userId = req.user.userId;

      const cart = await Cart.findOneAndUpdate(
        { userId },
        { items: [] },
        { new: true }
      );

      if (!cart) {
        return sendError(res, 404, 'Cart not found');
      }

      sendSuccess(res, 200, 'Cart cleared', { cart });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }
}

module.exports = new CartController();
