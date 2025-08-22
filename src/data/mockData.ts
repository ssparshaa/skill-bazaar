
// Dynamic fetch functions for users, services, and reviews
import { User, Service, Review } from '@/types';

export async function fetchCategories() {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/categories`);
  if (!response.ok) throw new Error('Failed to fetch categories');
  return response.json();
}

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/users`);
  if (!response.ok) throw new Error('Failed to fetch users');
  return response.json();
}

export async function fetchServices(): Promise<Service[]> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/services`);
  if (!response.ok) throw new Error('Failed to fetch services');
  return response.json();
}

export async function fetchReviews(): Promise<Review[]> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/reviews`);
  if (!response.ok) throw new Error('Failed to fetch reviews');
  return response.json();
}