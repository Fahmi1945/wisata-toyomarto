// Navigation Types
export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

// Destination Types
export interface Destination {
  id: string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery?: string[];
  location: {
    address: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  openingHours: string;
  ticketPrice: string;
  facilities: string[];
  featured: boolean;
}

// Itinerary Types
export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  description: string;
  duration?: string;
  location?: string;
}

// UMKM Types
export interface UMKM {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  products: Product[];
  owner: {
    name: string;
    phone: string;
  };
  address: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

// UI Component Props
export interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  image?: string;
  className?: string;
}

// Contact Form Types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

// SEO Types
export interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
}
