export interface Flavor {
  id: string;
  name: string;
  color: string;
  bgColor: string;
  glowClass: string;
  description: string;
  ingredients: string[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  flavor: string;
  quantity: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  flavor: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
