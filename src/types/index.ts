export interface PriceOption {
  duration: string; // e.g. "60 MIN", "90 MIN", "120 MIN"
  price: string;    // e.g. "₹1,000", "₹1,800"
  numericPrice: number;
}

export interface ServiceItem {
  id: string;
  idx: string;
  name: string;
  tagline?: string;
  category: 'Signature' | 'Therapeutic' | 'Specialty' | 'Hydrotherapy';
  img: string;
  desc: string;
  steps: string[];
  facts: { k: string; v: string }[];
  priceOptions: PriceOption[];
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'Suites' | 'Therapy Rooms' | 'Hydrotherapy' | 'Lounge & Ambiance' | 'Treatments';
  alt: string;
  aspect?: string;
  ratio?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  text: string;
  avatar: string;
  date?: string;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  treatment: string;
  duration: string;
  date: string;
  time: string;
  notes: string;
}
