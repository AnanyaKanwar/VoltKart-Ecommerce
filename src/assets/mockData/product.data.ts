import { ProductData } from '../../app/core/models/product.model';

export const TRENDING_PRODUCTS: ProductData[] = [
  {
    _id: '1',
    name: 'Headphones Wireless',
    category: 'Headphones',
    image: '/assets/Icons/PinkHeadPhone.png',
    price: 103.20,
    originalPrice: 120,
    rating: 4.2,
    reviews: 3,
    tags: ['new', 'featured'],
    sku: 'HP-WIRELESS-01',
    inStock: 45,
    description: 'Premium wireless headphones with crystal clear sound quality',
    longDescription: 'Experience immersive audio with our latest wireless headphones featuring advanced noise cancellation technology, 30-hour battery life, and premium comfort design for extended use.',
    features: [
      'Active Noise Cancellation (ANC)',
      '30-hour battery life',
      'Bluetooth 5.0 connectivity',
      'Premium comfort padding',
      'Built-in microphone for calls',
      'Foldable design for portability'
    ],
    specifications: {
      'Driver Size': '40mm',
      'Frequency Response': '20Hz - 20kHz',
      'Impedance': '32Ω',
      'Bluetooth Version': '5.0',
      'Battery': '3000mAh Li-ion',
      'Weight': '250g',
      'Colors': 'Pink, Black, White'
    },
    warranty: '2 Years Manufacturer Warranty',
    returnPolicy: '30-day hassle-free returns',
    shippingTime: '2-3 business days',
    colors: ['Pink', 'Black', 'White'],
    certifications: ['CE', 'FCC', 'RoHS'],
    customerReviews: [
      {
        author: 'Sarah M.',
        rating: 5,
        date: '2024-04-15',
        comment: 'Excellent sound quality and very comfortable for long listening sessions!',
        helpful: 24
      },
      {
        author: 'John D.',
        rating: 4,
        date: '2024-04-10',
        comment: 'Great battery life, though the ANC could be stronger.',
        helpful: 18
      }
    ]
  },
  {
    _id: '2',
    name: 'Gaming Headphone',
    category: 'Headphones',
    image: '/assets/Icons/TigerHeadphones.png',
    price: 123.50,
    originalPrice: 150,
    rating: 4.0,
    reviews: 2,
    tags: ['new', 'top-sellers'],
    sku: 'HP-GAMING-02',
    inStock: 32,
    description: 'Professional gaming headphones with immersive surround sound',
    longDescription: 'Designed for gamers who demand the best. Features 7.1 virtual surround sound, ultra-low latency connection, noise-isolating microphone, and RGB lighting for that competitive edge.',
    features: [
      '7.1 Virtual Surround Sound',
      'Ultra-low latency (1ms)',
      'Noise-isolating microphone',
      'RGB lighting with 16.8M colors',
      'Memory foam ear cushions',
      'Compatible with all platforms',
      'Volume control on headset'
    ],
    specifications: {
      'Driver Size': '50mm',
      'Frequency Response': '20Hz - 20kHz',
      'Impedance': '32Ω',
      'Connectivity': 'USB 2.4GHz Wireless',
      'Cable Length': '2m (detachable)',
      'Weight': '380g',
      'Lighting': 'RGB 16.8M colors'
    },
    warranty: '1 Year Manufacturer Warranty',
    returnPolicy: '30-day hassle-free returns',
    shippingTime: '1-2 business days',
    colors: ['Tiger Orange', 'Stealth Black'],
    certifications: ['CE', 'FCC'],
    customerReviews: [
      {
        author: 'Alex G.',
        rating: 5,
        date: '2024-04-12',
        comment: 'Perfect for gaming! The surround sound is amazing.',
        helpful: 32
      }
    ]
  },
  {
    _id: '3',
    name: 'Headphone with Mic',
    category: 'Headphones',
    image: '/assets/Icons/JBLBlueHeaphones.png',
    price: 110.00,
    originalPrice: 140,
    rating: 4.5,
    reviews: 3,
    tags: ['featured'],
    sku: 'HP-MIC-03',
    inStock: 68,
    description: 'Professional headphones with premium microphone for calls and music',
    longDescription: 'All-in-one solution for professionals and music lovers. Features a premium microphone for crystal clear calls, adaptive EQ, and seamless multi-device connectivity.',
    features: [
      'Premium noise-cancelling microphone',
      'Adaptive EQ technology',
      'Multi-device pairing',
      'Inline remote control',
      'Fast charging (10min = 2hrs)',
      'Water-resistant design (IPX4)',
      'Voice assistant integration'
    ],
    specifications: {
      'Driver Size': '40mm',
      'Frequency Response': '20Hz - 20kHz',
      'Microphone': 'Noise-cancelling, uni-directional',
      'Bluetooth': '5.1',
      'Battery': '2500mAh',
      'Charging Time': '2 hours',
      'Waterproof Rating': 'IPX4'
    },
    warranty: '2 Years Manufacturer Warranty',
    returnPolicy: '30-day hassle-free returns',
    shippingTime: '2-3 business days',
    colors: ['Ocean Blue', 'Midnight Black', 'Pearl White'],
    certifications: ['CE', 'FCC', 'RoHS', 'IPX4'],
    customerReviews: [
      {
        author: 'Emma R.',
        rating: 5,
        date: '2024-04-14',
        comment: 'Great microphone quality for video calls. Highly recommended!',
        helpful: 19
      },
      {
        author: 'Mike T.',
        rating: 4,
        date: '2024-04-08',
        comment: 'Good product, comfortable to wear all day.',
        helpful: 15
      }
    ]
  },
  {
    _id: '4',
    name: 'Galaxy Android Tablet',
    category: 'Mobile Tablets',
    image: '/assets/Icons/SamsungBlackPhone.png',
    price: 288.00,
    originalPrice: 320,
    rating: 4.3,
    reviews: 2,
    tags: ['top-sellers'],
    outOfStock: true,
    sku: 'TAB-GALAXY-04',
    inStock: 0,
    description: 'High-performance Android tablet with stunning display',
    longDescription: 'Samsung Galaxy Tab offers exceptional performance with a brilliant AMOLED display, powerful processor, and all-day battery life. Perfect for productivity and entertainment.',
    features: [
      '11-inch AMOLED display',
      'Snapdragon 888 processor',
      'Up to 8GB RAM',
      '13MP + 8MP cameras',
      'IP68 water resistance',
      'Knox security',
      'MicroSD card slot (up to 1TB)'
    ],
    specifications: {
      'Display': '11 inch AMOLED, 2560x1600',
      'Processor': 'Snapdragon 888',
      'RAM': '8GB',
      'Storage': '128GB / 256GB',
      'Cameras': '13MP rear, 8MP front',
      'Battery': '7040mAh',
      'OS': 'Android 13'
    },
    warranty: '1 Year Manufacturer Warranty',
    returnPolicy: '14-day returns (out of stock)',
    shippingTime: '3-5 business days',
    sizes: ['128GB', '256GB'],
    colors: ['Graphite Black', 'Silver'],
    certifications: ['CE', 'FCC', 'IP68'],
    customerReviews: []
  },
  {
    _id: '5',
    name: 'iPhone 14 Pro',
    category: 'Mobile Tablets',
    image: '/assets/Icons/IphoneGreen.png',
    price: 1019.15,
    originalPrice: 1200,
    rating: 4.8,
    reviews: 4,
    tags: ['featured', 'top-sellers'],
    sku: 'MOB-IPHONE14PRO-05',
    inStock: 28,
    description: 'Latest iPhone with cutting-edge A16 Bionic chip and advanced camera system',
    longDescription: 'The most powerful iPhone ever. Features the revolutionary A16 Bionic chip, Dynamic Island display, and Pro camera system with Cinematic Mode. Experience photography like never before.',
    features: [
      'A16 Bionic chip',
      'Dynamic Island notch',
      'ProMotion 120Hz display',
      'Pro camera system (48MP)',
      'Cinematic Mode video',
      'Night mode photography',
      'Titanium design',
      'Ceramic Shield front'
    ],
    specifications: {
      'Display': '6.1 inch Super Retina XDR',
      'Processor': 'A16 Bionic',
      'Camera': '48MP main, 12MP ultra-wide, 12MP 3x telephoto',
      'Battery': 'Up to 20 hours',
      'Storage': '128GB / 256GB / 512GB / 1TB',
      'Water Resistance': 'IP68 (up to 6m)',
      'OS': 'iOS 16'
    },
    warranty: '1 Year Limited Warranty',
    returnPolicy: '14-day free returns',
    shippingTime: '1-2 business days',
    colors: ['Deep Purple', 'Gold', 'Silver', 'Space Black', 'Sierra Blue'],
    sizes: ['128GB', '256GB', '512GB', '1TB'],
    certifications: ['CE', 'FCC', 'IP68'],
    customerReviews: [
      {
        author: 'Lisa K.',
        rating: 5,
        date: '2024-04-16',
        comment: 'Amazing camera quality and performance. Worth every penny!',
        helpful: 42
      },
      {
        author: 'Tom B.',
        rating: 5,
        date: '2024-04-13',
        comment: 'Fast, responsive, and the display is gorgeous.',
        helpful: 38
      },
      {
        author: 'Rachel H.',
        rating: 4,
        date: '2024-04-10',
        comment: 'Great phone but battery could be better.',
        helpful: 29
      }
    ]
  },
  {
    _id: '6',
    name: 'Apple iPad Air',
    category: 'Mobile Tablets',
    image: '/assets/Icons/IPadMini.png',
    price: 949.05,
    originalPrice: 1100,
    rating: 4.6,
    reviews: 2,
    tags: ['new'],
    sku: 'TAB-IPADAIR-06',
    inStock: 15,
    description: 'Powerful iPad Air with M1 chip and stunning display',
    longDescription: 'iPad Air combines stunning design with exceptional performance. Featuring the powerful M1 chip, beautiful Liquid Retina display, and support for Apple Pencil and Magic Keyboard.',
    features: [
      'M1 chip',
      '10.9-inch Liquid Retina display',
      'ProMotion 60Hz',
      'Apple Pencil support',
      'Magic Keyboard compatible',
      'iPadOS 16',
      'Wi-Fi 6E',
      'USB-C connectivity'
    ],
    specifications: {
      'Display': '10.9 inch Liquid Retina',
      'Processor': 'M1 chip',
      'RAM': '8GB',
      'Storage': '64GB / 256GB',
      'Cameras': '12MP rear, 12MP Ultra Wide front',
      'Battery': 'Up to 10 hours',
      'Connectivity': 'Wi-Fi 6E, Bluetooth 5.3'
    },
    warranty: '1 Year Limited Warranty',
    returnPolicy: '14-day free returns',
    shippingTime: '2-3 business days',
    colors: ['Space Gray', 'Silver', 'Rose Gold', 'Green', 'Sky Blue'],
    sizes: ['64GB', '256GB'],
    certifications: ['CE', 'FCC'],
    customerReviews: [
      {
        author: 'Designer Pro',
        rating: 5,
        date: '2024-04-11',
        comment: 'Perfect for design work. The display and performance are outstanding!',
        helpful: 27
      }
    ]
  },
  {
    _id: '7',
    name: 'DeepCool Air Cooler',
    category: 'CPU Heat Pipes',
    image: '/assets/Icons/BlackCooler.png',
    price: 80.00,
    originalPrice: 120,
    rating: 4.4,
    reviews: 2,
    tags: ['featured'],
    sku: 'COOL-DEEPCOOL-07',
    inStock: 52,
    description: 'High-performance CPU cooler with advanced heat pipe technology',
    longDescription: 'DeepCool air cooler delivers exceptional cooling performance with direct contact heatbase, multiple heat pipes, and large aluminum fins for optimal heat dissipation.',
    features: [
      '6 high-performance heat pipes',
      'Direct contact heatbase',
      'Aluminum fins',
      'PWM controlled fan',
      'Multiple CPU socket support',
      'Low noise operation',
      'Easy installation'
    ],
    specifications: {
      'Heatpipes': '6x 6mm',
      'Fan Size': '120mm PWM',
      'Fan Speed': '500-1500 RPM',
      'Noise Level': '< 25dB',
      'TDP': 'Up to 220W',
      'Socket Support': 'LGA 1700, AM5, others',
      'Dimensions': '150x120x160mm'
    },
    warranty: '5 Years Manufacturer Warranty',
    returnPolicy: '30-day returns',
    shippingTime: '2-4 business days',
    colors: ['Black', 'White'],
    certifications: ['CE', 'FCC'],
    customerReviews: [
      {
        author: 'PC Builder',
        rating: 4,
        date: '2024-04-09',
        comment: 'Great cooling performance at a reasonable price.',
        helpful: 14
      }
    ]
  },
  {
    _id: '8',
    name: 'Antec Air Cooler',
    category: 'CPU Heat Pipes',
    image: '/assets/Icons/Cooler.png',
    price: 80.00,
    originalPrice: 100,
    rating: 4.5,
    reviews: 2,
    tags: ['new', 'top-sellers'],
    sku: 'COOL-ANTEC-08',
    inStock: 38,
    description: 'Premium Antec cooler with silent operation and superior cooling',
    longDescription: 'Antec offers premium CPU cooling with innovative fan design, enhanced airflow, and whisper-quiet operation. Perfect for both gaming and workstation builds.',
    features: [
      'Twin-tower design',
      '4 direct contact heatpipes',
      'Silent fan blade design',
      'RGB lighting',
      'Dual fan support',
      'Universal socket compatibility',
      'Optimal airflow design'
    ],
    specifications: {
      'Design': 'Twin-tower',
      'Heatpipes': '4x 8mm',
      'Fans': 'Dual 120mm RGB',
      'Fan Speed': '300-1800 RPM',
      'Noise': '< 22dB',
      'TDP': 'Up to 260W',
      'Height': '158mm'
    },
    warranty: '5 Years Manufacturer Warranty',
    returnPolicy: '30-day returns',
    shippingTime: '2-4 business days',
    colors: ['Black'],
    certifications: ['CE', 'FCC', 'RoHS'],
    customerReviews: [
      {
        author: 'Tech Enthusiast',
        rating: 5,
        date: '2024-04-14',
        comment: 'Silent and efficient. Excellent value for money!',
        helpful: 21
      }
    ]
  },
  {
    _id: '9',
    name: 'SmartWatch Pro',
    category: 'Smart Watch',
    image: '/assets/Icons/SmartWatchBlack.png',
    price: 199.99,
    originalPrice: 250,
    rating: 4.7,
    reviews: 5,
    tags: ['new', 'featured'],
    sku: 'WATCH-SMART-09',
    inStock: 61,
    description: 'Advanced smartwatch with health tracking and premium features',
    longDescription: 'SmartWatch Pro delivers comprehensive health monitoring, fitness tracking, and smart features in a sleek design. Monitor heart rate, sleep, steps, and stay connected all day.',
    features: [
      'AMOLED touchscreen',
      'Heart rate and SpO2 monitoring',
      'Sleep tracking with insights',
      'Fitness modes (100+)',
      'Built-in GPS',
      'Water resistant (5ATM)',
      ' 14-day battery life',
      'Quick reply messaging'
    ],
    specifications: {
      'Display': '1.4 inch AMOLED',
      'Resolution': '454x454',
      'Processor': 'Dual-core processor',
      'RAM': '1GB',
      'Storage': '8GB',
      'Battery': '450mAh',
      'Connectivity': 'Bluetooth 5.0, NFC',
      'Water Rating': '5ATM'
    },
    warranty: '1 Year Manufacturer Warranty',
    returnPolicy: '30-day free returns',
    shippingTime: '1-2 business days',
    colors: ['Midnight Black', 'Titanium Gray', 'Rose Gold', 'Ocean Blue'],
    certifications: ['CE', 'FCC', '5ATM'],
    customerReviews: [
      {
        author: 'Fitness Lover',
        rating: 5,
        date: '2024-04-15',
        comment: 'Excellent health tracking and beautiful display!',
        helpful: 36
      },
      {
        author: 'Tech Geek',
        rating: 5,
        date: '2024-04-12',
        comment: 'Battery life is impressive. Very satisfied!',
        helpful: 29
      },
      {
        author: 'Daily User',
        rating: 4,
        date: '2024-04-09',
        comment: 'Great watch, very useful for fitness tracking.',
        helpful: 22
      }
    ]
  }
];
