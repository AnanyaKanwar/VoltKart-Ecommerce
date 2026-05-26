/**
 * Seed Database with Sample Products
 * Run: node scripts/seed.js
 */

const Product = require('../models/Product');

const sampleProducts = [
  {
    id: "1",
    name: "Headphones Wireless",
    category: "Headphones",
    image: "/resuableIcons/PinkHeadPhone.png",
    price: 103.20,
    originalPrice: 120,
    rating: 4.2,
    reviews: 3,
    tags: ["new", "featured"],
    sku: "HP-WIRELESS-01",
    inStock: 45,
    description: "Premium wireless headphones with crystal clear sound quality",
    longDescription: "Experience immersive audio with our latest wireless headphones featuring advanced noise cancellation technology, 30-hour battery life, and premium comfort design for extended use.",
    features: [
      "Active Noise Cancellation (ANC)",
      "30-hour battery life",
      "Bluetooth 5.0 connectivity",
      "Premium comfort padding",
      "Built-in microphone for calls",
      "Foldable design for portability"
    ],
    specifications: {
      "Driver Size": "40mm",
      "Frequency Response": "20Hz - 20kHz",
      "Impedance": "32Ω",
      "Bluetooth Version": "5.0",
      "Battery": "3000mAh Li-ion",
      "Weight": "250g",
      "Colors": "Pink, Black, White"
    },
    warranty: "2 Years Manufacturer Warranty",
    returnPolicy: "30-day hassle-free returns",
    shippingTime: "2-3 business days",
    colors: ["Pink", "Black", "White"],
    certifications: ["CE", "FCC", "RoHS"]
  },
  {
    id: "2",
    name: "Gaming Headphone",
    category: "Headphones",
    image: "/resuableIcons/TigerHeadphones.png",
    price: 123.50,
    originalPrice: 150,
    rating: 4.0,
    reviews: 2,
    tags: ["featured"],
    sku: "HP-GAMING-02",
    inStock: 32,
    description: "High-performance gaming headphones with immersive sound",
    longDescription: "Professional gaming headphones designed for competitive gameplay with surround sound, low latency, and ergonomic design.",
    features: [
      "7.1 Surround Sound",
      "Low Latency Connection",
      "RGB Lighting",
      "Ergonomic Design",
      "Noise Isolation",
      "Built-in Microphone"
    ],
    specifications: {
      "Driver Size": "50mm",
      "Frequency Response": "20Hz - 20kHz",
      "Impedance": "32Ω",
      "Connection": "Wired/Wireless",
      "Weight": "280g"
    },
    warranty: "1 Year Manufacturer Warranty",
    returnPolicy: "30-day returns",
    shippingTime: "2-3 business days",
    colors: ["Black", "RGB"],
    certifications: ["CE", "FCC"]
  }
];

async function seedDatabase() {
  try {
    console.log('Starting database seeding...');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert sample products
    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`Successfully inserted ${insertedProducts.length} products`);
    
    console.log('Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
