export interface ProductData {
  _id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviews?: number;
  tags?: string[];
  outOfStock?: boolean;
  description?: string;
  longDescription?: string;
  features?: string[];
  specifications?: { [key: string]: string };
  warranty?: string;
  inStock?: number;
  sku?: string;
  colors?: string[];
  sizes?: string[];
  returnPolicy?: string;
  shippingTime?: string;
  certifications?: string[];
  customerReviews?: {
    author: string;
    rating: number;
    date: string;
    comment: string;
    helpful: number;
  }[];
}

export type ProductDataList = ProductData[];
