const Wishlist = require('../models/wishlist.model');
const Product = require('../models/product.model');
const { sendSuccess, sendError } = require('../utils/response.utils');

class WishlistController {
  /**
   * Get user's wishlist
   */
  async getWishlist(req, res) {
    try {
      let wishlist = await Wishlist.findOne({ userId: req.user.userId }).populate('items.productId');
      
      if (!wishlist) {
        return sendSuccess(res, 200, 'Wishlist is empty', { wishlist: { items: [], totalItems: 0 } });
      }

      sendSuccess(res, 200, 'Wishlist retrieved', { wishlist });
    } catch (error) {
      sendError(res, 500, error.message);
    }
  }

  /**
   * Add item to wishlist
   */
  async addToWishlist(req, res) {
    try {
      const { productId } = req.body;
      const userId = req.user.userId;

      if (!productId) {
        return sendError(res, 400, 'productId is required');
      }

      const product = await Product.findById(productId);
      if (!product) {
        return sendError(res, 404, 'Product not found');
      }

      let wishlist = await Wishlist.findOne({ userId });

      if (!wishlist) {
        wishlist = await Wishlist.create({
          userId,
          items: [{
            productId
          }]
        });
      } else {
        const existingItem = wishlist.items.find(item => item.productId.toString() === productId);
        
        if (existingItem) {
          return sendSuccess(res, 200, 'Already in wishlist', { wishlist });
        }

        wishlist.items.push({
          productId
        });
        await wishlist.save();
      }

      await wishlist.populate('items.productId');
      sendSuccess(res, 201, 'Item added to wishlist', { wishlist });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  /**
   * Remove item from wishlist
   */
  async removeFromWishlist(req, res) {
    try {
      const { productId } = req.params;
      const userId = req.user.userId;

      const wishlist = await Wishlist.findOne({ userId });

      if (!wishlist) {
        return sendError(res, 404, 'Wishlist not found');
      }

      wishlist.items = wishlist.items.filter(item => item.productId.toString() !== productId);
      await wishlist.save();
      await wishlist.populate('items.productId');

      sendSuccess(res, 200, 'Item removed from wishlist', { wishlist });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  /**
   * Clear entire wishlist
   */
  async clearWishlist(req, res) {
    try {
      const userId = req.user.userId;

      const wishlist = await Wishlist.findOneAndUpdate(
        { userId },
        { items: [] },
        { new: true }
      );

      if (!wishlist) {
        return sendError(res, 404, 'Wishlist not found');
      }

      sendSuccess(res, 200, 'Wishlist cleared', { wishlist });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }

  /**
   * Check if product is in wishlist
   */
  async isInWishlist(req, res) {
    try {
      const { productId } = req.params;
      const userId = req.user.userId;

      const wishlist = await Wishlist.findOne({ userId });

      if (!wishlist) {
        return sendSuccess(res, 200, 'Not in wishlist', { isInWishlist: false });
      }

      const isInWishlist = wishlist.items.some(item => item.productId.toString() === productId);
      sendSuccess(res, 200, 'Wishlist check', { isInWishlist });
    } catch (error) {
      sendError(res, 400, error.message);
    }
  }
}

module.exports = new WishlistController();
