import { Product, Category, Testimonial, SliderItem } from "./types";

export const sliderItems: SliderItem[] = [
  {
    id: 1,
    image: "/images/slider1.jpg",
    title: "Sona Masuri Brown Rice",
    subtitle: "Satvik Aahar, Shuddh Vichar"
  },
  {
    id: 2,
    image: "/images/slider2.jpg",
    title: "100% Certified Organic Grains",
    subtitle: "One Purity Can Change Everything"
  },
  {
    id: 3,
    image: "/images/slider3.jpg",
    title: "Pure Oils & Premium Ghee",
    subtitle: "Traditional taste, direct from the farms"
  }
];

export const categories: Category[] = [
  {
    id: 1,
    name: "Grains",
    icon: "/images/parampara-Icons_0122.png"
  },
  {
    id: 2,
    name: "Spices",
    icon: "/images/parampara-Icons_0122.png"
  },
  {
    id: 3,
    name: "Oils & Ghee",
    icon: "/images/parampara-Icons_0122.png"
  },
  {
    id: 4,
    name: "Pulses",
    icon: "/images/parampara-Icons_0122.png"
  },
  {
    id: 5,
    name: "Flours",
    icon: "/images/parampara-Icons_0122.png"
  },
  {
    id: 6,
    name: "Sweeteners",
    icon: "/images/parampara-Icons_0122.png"
  }
];

export const products: Product[] = [
  {
    id: 11,
    title: "Krishna Kamod Rice",
    category: "Grains",
    price: 400.0,
    maxPrice: 1200.0,
    rating: 5.0,
    image: "/images/products/Krishna_Kamod_Rice.jpeg",
    description: "Parampara Organic ®️ - Krishna Kamod also known as Basmati of Gujarat is known for its taste and aroma.",
    tag: "Best Deal",
    inStock: true
  },
  {
    id: 12,
    title: "Brown Basmati Rice",
    category: "Grains",
    price: 109.0,
    rating: 5.0,
    image: "/images/products/Brown_Basmati_Rice.jpeg",
    description: "Parampara Organic ®️ - Premium quality Brown Basmati Rice, loaded with dietary fiber and essential nutrients.",
    tag: "Best Deal",
    inStock: true
  },
  {
    id: 13,
    title: "Organic Wheat Tukda",
    category: "Grains",
    price: 240.0,
    maxPrice: 680.0,
    rating: 4.8,
    image: "/images/products/Krishna_Kamod_Rice.jpeg",
    description: "Parampara Organic ®️ - Premium Sharbati Tukda wheat grains, naturally grown without synthetic chemicals.",
    tag: "Popular",
    inStock: true
  },
  {
    id: 14,
    title: "Organic Turmeric Powder",
    category: "Spices",
    price: 85.0,
    rating: 5.0,
    image: "/images/products/Brown_Basmati_Rice.jpeg",
    description: "Parampara Organic ®️ - 100% pure organic turmeric powder with high curcumin content, sourced from premium farms.",
    tag: "Hot Seller",
    inStock: true
  },
  {
    id: 15,
    title: "Organic Mustard Oil",
    category: "Oils & Ghee",
    price: 195.0,
    rating: 4.9,
    image: "/images/products/Krishna_Kamod_Rice.jpeg",
    description: "Parampara Organic ®️ - Cold-pressed pure organic mustard oil, rich in MUFA and natural antioxidants.",
    tag: "Pure Cold",
    inStock: true
  },
  {
    id: 16,
    title: "Organic Cow Ghee",
    category: "Oils & Ghee",
    price: 650.0,
    maxPrice: 1250.0,
    rating: 5.0,
    image: "/images/products/Brown_Basmati_Rice.jpeg",
    description: "Parampara Organic ®️ - Hand-churned A2 Vedic cow ghee prepared using the traditional Bilona method.",
    tag: "Top Offer",
    inStock: true
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    reviewerName: "Jaydeep Goswami",
    role: "Founder & CEO - infinitietech",
    text: "Testimonial Pages are a key to increased conversion rates. Parampara Organic products are exceptionally pure and of premium quality. Highly recommended for a healthy lifestyle!",
    avatar: "JG"
  },
  {
    id: 2,
    reviewerName: "Saurabh Sharma",
    role: "Regular Customer",
    text: "The Brown Basmati Rice is excellent! It has a great aroma and taste. Customer service is also very responsive and helpful.",
    avatar: "SS"
  },
  {
    id: 3,
    reviewerName: "Anita Patel",
    role: "Health Enthusiast",
    text: "Switching to Parampara Organic's mustard oil and ghee was the best decision for my family. The purity and taste are unmatched.",
    avatar: "AP"
  }
];
