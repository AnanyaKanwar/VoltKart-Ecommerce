#!/usr/bin/env node

/**
 * Database Seeding Script
 * Reads product data from frontend and populates MongoDB
 */

require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Models
const Product = require('./src/models/product.model');
const Category = require('./src/models/category.model');
const User = require('./src/models/user.model');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/voltkart';

// Frontend data paths
const PRODUCTS_FILE = path.join(__dirname, '../VoltKartFrontend/public/assets/Data/all-products.json');
const IMAGES_BASE_PATH = '/assets';

/**
 * Connect to MongoDB
 */
async function connectDB() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✓ MongoDB Connected');
  } catch (error) {
    console.error('✗ MongoDB Connection Failed:', error.message);
    process.exit(1);
  }
}

/**
 * Create or get categories from products
 */
async function seedCategories(products) {
  console.log('\n📂 Processing Categories...');
  const categories = new Map();

  for (const product of products) {
    const categoryName = product.category || 'Uncategorized';
    
    if (!categories.has(categoryName)) {
      try {
        let category = await Category.findOne({ name: categoryName });
        
        if (!category) {
          category = new Category({
            name: categoryName,
            slug: categoryName.toLowerCase().replace(/\s+/g, '-'),
            description: `${categoryName} products`,
            isActive: true
          });
          await category.save();
          console.log(`  ✓ Created category: ${categoryName}`);
        } else {
          console.log(`  ✓ Category exists: ${categoryName}`);
        }
        
        categories.set(categoryName, category._id);
      } catch (error) {
        console.error(`  ✗ Error creating category ${categoryName}:`, error.message);
      }
    }
  }
  
  return categories;
}

/**
 * Transform frontend product to backend schema
 */
function transformProduct(frontendProduct, categoryId) {
  return {
    name: frontendProduct.name,
    slug: frontendProduct.name.toLowerCase().replace(/\s+/g, '-'),
    description: frontendProduct.description || '',
    longDescription: frontendProduct.longDescription || frontendProduct.description || '',
    category: categoryId,
    price: frontendProduct.price,
    originalPrice: frontendProduct.originalPrice || frontendProduct.price,
    discount: Math.round(((frontendProduct.originalPrice - frontendProduct.price) / frontendProduct.originalPrice) * 100) || 0,
    stock: frontendProduct.inStock || 0,
    sku: frontendProduct.sku || `SKU-${Date.now()}`,
    images: frontendProduct.image ? [IMAGES_BASE_PATH + frontendProduct.image] : [],
    rating: frontendProduct.rating || 0,
    reviews: frontendProduct.reviews || 0,
    features: frontendProduct.features || [],
    specifications: frontendProduct.specifications || {},
    colors: frontendProduct.colors || [],
    sizes: frontendProduct.sizes || [],
    warranty: frontendProduct.warranty || '1 Year',
    returnPolicy: frontendProduct.returnPolicy || '30 days',
    shippingTime: frontendProduct.shippingTime || '2-3 business days',
    certifications: frontendProduct.certifications || [],
    isFeatured: (frontendProduct.tags && frontendProduct.tags.includes('featured')) || false,
    isNewProduct: (frontendProduct.tags && frontendProduct.tags.includes('new')) || false
  };
}

/**
 * Seed products
 */
async function seedProducts(products, categories) {
  console.log('\n📦 Processing Products...');
  
  let successCount = 0;
  let skipCount = 0;

  for (const product of products) {
    try {
      const categoryName = product.category || 'Uncategorized';
      const categoryId = categories.get(categoryName);

      if (!categoryId) {
        console.log(`  ⚠ Skipping product "${product.name}" - category not found`);
        skipCount++;
        continue;
      }

      // Check if product already exists
      const existingProduct = await Product.findOne({ sku: product.sku });

      if (existingProduct) {
        console.log(`  ℹ Product exists (SKU: ${product.sku}): ${product.name}`);
        skipCount++;
        continue;
      }

      // Transform and create product
      const transformedProduct = transformProduct(product, categoryId);
      const newProduct = new Product(transformedProduct);
      await newProduct.save();

      console.log(`  ✓ Created: ${product.name} (${product.sku})`);
      successCount++;
    } catch (error) {
      console.error(`  ✗ Error creating product "${product.name}":`, error.message);
    }
  }

  console.log(`\n  Summary: ${successCount} created, ${skipCount} skipped`);
  return successCount;
}

/**
 * Create demo admin user
 */
async function seedAdminUser() {
  console.log('\n👤 Processing Admin User...');
  
  try {
    const existingAdmin = await User.findOne({ role: 'admin' });
    
    if (existingAdmin) {
      console.log('  ℹ Admin user already exists');
      return;
    }

    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@voltkart.com',
      password: 'admin123456',
      phone: '+1234567890',
      role: 'admin'
    });

    await adminUser.save();
    console.log('  ✓ Admin user created');
    console.log('    Email: admin@voltkart.com');
    console.log('    Password: admin123456');
  } catch (error) {
    console.error('  ✗ Error creating admin user:', error.message);
  }
}

/**
 * Main seed function
 */
async function seedDatabase() {
  try {
    // Connect to database
    await connectDB();

    // Read products from frontend
    console.log('\n📖 Reading product data from frontend...');
    if (!fs.existsSync(PRODUCTS_FILE)) {
      console.error(`✗ Product file not found: ${PRODUCTS_FILE}`);
      process.exit(1);
    }

    const fileContent = fs.readFileSync(PRODUCTS_FILE, 'utf-8');
    const productData = JSON.parse(fileContent);
    const products = productData.products || [];

    console.log(`✓ Read ${products.length} products from frontend`);

    // Seed categories
    const categories = await seedCategories(products);

    // Seed products
    const productCount = await seedProducts(products, categories);

    // Seed admin user
    await seedAdminUser();

    // Summary
    console.log('\n');
    console.log('╔════════════════════════════════════════════════════════╗');
    console.log('║          ✓ Database Seeding Complete!                  ║');
    console.log('╚════════════════════════════════════════════════════════╝');
    console.log('\n📊 Summary:');
    console.log(`  • Categories: ${categories.size}`);
    console.log(`  • Products: ${productCount}`);
    console.log(`  • Admin User: Created`);
    console.log('\n🔐 Test Admin Credentials:');
    console.log('  Email: admin@voltkart.com');
    console.log('  Password: admin123456');
    console.log('\n🚀 Ready to test API!');
    console.log('   http://localhost:3000/api/health\n');

    process.exit(0);
  } catch (error) {
    console.error('✗ Seeding failed:', error);
    process.exit(1);
  }
}

// Run seeding
seedDatabase();
