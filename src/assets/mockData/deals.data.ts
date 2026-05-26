import { ProductData } from '../../app/core/models/product.model';

export interface DealProduct extends ProductData {
  dealPrice?: number;
}

export const DEALS_PRODUCTS: DealProduct[] = [
  {
    _id: '2',
    name: 'Gaming Headphone',
    category: 'Headphones',
    image: '/resuableIcons/TigerHeadphones.png',
    price: 123.50,
    originalPrice: 150,
    rating: 4.0,
    reviews: 2,
    tags: ['featured'],
    dealPrice: 123.50
  },
  {
    _id: '9',
    name: 'SmartWatch Pro',
    category: 'Smart Watch',
    image: '/resuableIcons/SmartWatchBlack.png',
    price: 199.99,
    originalPrice: 250,
    rating: 4.7,
    reviews: 5,
    tags: ['featured'],
    dealPrice: 199.99
  },
  {
    _id: '5',
    name: 'iPhone 14 Pro',
    category: 'Mobile Tablets',
    image: '/resuableIcons/IphoneGreen.png',
    price: 899.99,
    originalPrice: 1200,
    rating: 4.8,
    reviews: 4,
    tags: ['top-sellers'],
    dealPrice: 899.99
  },
  {
    _id: '7',
    name: 'DeepCool Air Cooler',
    category: 'CPU Heat Pipes',
    image: '/resuableIcons/BlackCooler.png',
    price: 65.00,
    originalPrice: 120,
    rating: 4.4,
    reviews: 2,
    tags: ['featured'],
    dealPrice: 65.00
  },
  {
    _id: '1',
    name: 'Headphones Wireless',
    category: 'Headphones',
    image: '/resuableIcons/PinkHeadPhone.png',
    price: 85.50,
    originalPrice: 120,
    rating: 4.2,
    reviews: 3,
    tags: ['new'],
    dealPrice: 85.50
  },
  {
    _id: '6',
    name: 'Apple iPad Air',
    category: 'Mobile Tablets',
    image: '/resuableIcons/IPadMini.png',
    price: 749.99,
    originalPrice: 1100,
    rating: 4.6,
    reviews: 2,
    tags: ['featured'],
    dealPrice: 749.99
  },
  {
    _id: '4',
    name: 'Galaxy Android Tablet',
    category: 'Mobile Tablets',
    image: '/resuableIcons/SamsungBlackPhone.png',
    price: 199.99,
    originalPrice: 320,
    rating: 4.3,
    reviews: 2,
    tags: ['top-sellers'],
    dealPrice: 199.99
  },
  {
    _id: '8',
    name: 'Antec Air Cooler',
    category: 'CPU Heat Pipes',
    image: '/resuableIcons/Cooler.png',
    price: 59.99,
    originalPrice: 100,
    rating: 4.5,
    reviews: 2,
    tags: ['new'],
    dealPrice: 59.99
  }
];
