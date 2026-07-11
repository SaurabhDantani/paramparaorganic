export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  maxPrice?: number; // for range prices like ₹ 400.00 - ₹ 1,200.00
  rating: number; // e.g. 5.0
  image: string; // e.g. /images/products/...
  description: string;
  tag?: string; // e.g. "Best Deal", "Top Offer"
  inStock: boolean;
}

export interface Category {
  id: number;
  name: string;
  icon: string; // e.g. /images/parampara-Icons_0122.png
}

export interface Testimonial {
  id: number;
  reviewerName: string;
  role: string;
  text: string;
  avatar: string; // e.g. /images/user-icon.png or placeholder
}

export interface SliderItem {
  id: number;
  image: string; // e.g. /images/slider1.jpg
  title?: string;
  subtitle?: string;
}
