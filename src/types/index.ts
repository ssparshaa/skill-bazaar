export interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  role: 'professional' | 'customer';
  avatarUrl?: string;
  bio?: string;
  location?: string;
    skills?: string[];
  yearsExperience?: number;
  averageRating?: number;
  reviewCount?: number;
  createdAt?: string;
  age?: number;
  certificates?: string[];
  education?: string;
  languages?: string[];
}

export interface Service {
  _id?: string;
  id?: string;
  owner: User | string;
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  tags?: string[];
  price?: number;
  currency?: string;
  deliveryTimeDays?: number;
  images?: string[];
  level?: 'Beginner' | 'Intermediate' | 'Expert';
  averageRating?: number;
  reviewCount?: number;
  completedOrders?: number;
  createdAt?: string;
}

export interface Review {
  _id?: string;
  id?: string;
  service: string | Service;
  author: User | string;
  rating: number;
  comment?: string;
  createdAt?: string;
}

export interface Order {
  id: string;
  service: Service;
  buyer: User;
  seller: User;
  price: number;
  status: 'pending' | 'in_progress' | 'delivered' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface SearchFilters {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
    comment?: string;
  level?: string;
  skills?: string[];
  sortBy?: 'relevance' | 'rating' | 'price_asc' | 'price_desc' | 'newest';
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  totalPages: number;
  totalItems: number;
}