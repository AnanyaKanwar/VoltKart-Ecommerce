const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    description: String,
    longDescription: String,
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    originalPrice: {
      type: Number,
      min: 0
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    image: String,
    images: [String],
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    reviews: {
      type: Number,
      default: 0
    },
    tags: [String],
    sku: {
      type: String,
      unique: true
    },
    stock: {
      type: Number,
      default: 0
    },
    features: [String],
    specifications: mongoose.Schema.Types.Mixed,
    warranty: String,
    returnPolicy: String,
    shippingTime: String,
    colors: [String],
    sizes: [String],
    certifications: [String],
    isFeatured: {
      type: Boolean,
      default: false
    },
    isNewProduct: {
      type: Boolean,
      default: false
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true, suppressReservedKeysWarning: true }
);

module.exports = mongoose.model('Product', productSchema);
