export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  rating: number;
  price: number;
  currency: string;
  featured: boolean;
}

export interface Trip {
  id: string;
  title: string;
  destination: string;
  duration: number;
  price: number;
  currency: string;
  image: string;
  description: string;
  rating: number;
  reviewCount: number;
  highlights: string[];
}

export interface SearchFormData {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}