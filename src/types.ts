export interface ProductSpec {
  label: string;
  value: string;
  icon: string;
}

export interface BikeVariant {
  id: string;
  name: string;
  tagline: string;
  description: string;
  year: string;
  price: number;
  image: string;
  accentColor: string; // e.g. '#c88d55' for copper, '#ffffff' for white, etc.
  glowClass: string;
  specs: {
    speed: string;
    range: string;
    weight: string;
    charging: string;
    power: string;
    frame: string;
  };
  keyFeatures: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface CartItem {
  variant: BikeVariant;
  quantity: number;
  selectedColor: string;
}
