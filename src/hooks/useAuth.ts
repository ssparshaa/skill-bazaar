import { useState, useEffect, createContext, useContext } from 'react';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: 'professional' | 'customer') => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// API helper function
const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const token = localStorage.getItem('token');
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || 'API call failed');
  }
  
  return data;
};

export const useAuthProvider = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const data = await apiCall('/auth/me');
          if (data.success && data.user) {
            setUser({
              id: data.user._id,
              name: data.user.name,
              email: data.user.email,
              role: data.user.role,
              avatarUrl: data.user.avatarUrl || '',
              bio: data.user.bio || '',
              location: data.user.location || '',
              skills: data.user.skills || [],
              yearsExperience: data.user.yearsExperience || 0,
              averageRating: data.user.averageRating || 0,
              reviewCount: data.user.reviewCount || 0,
              createdAt: data.user.createdAt,
            });
          }
        } catch (error) {
          // Token is invalid, remove it
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const data = await apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      if (data.success && data.user && data.token) {
        const userData: User = {
          id: data.user._id,
          name: data.user.name,
          email: data.user.email,
          role: data.user.role,
          avatarUrl: data.user.avatarUrl || '',
          bio: data.user.bio || '',
          location: data.user.location || '',
          skills: data.user.skills || [],
          yearsExperience: data.user.yearsExperience || 0,
          averageRating: data.user.averageRating || 0,
          reviewCount: data.user.reviewCount || 0,
          createdAt: data.user.createdAt,
        };

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
      } else {
        throw new Error('Login failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string, role: 'professional' | 'customer') => {
    setLoading(true);
    try {
      const data = await apiCall('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password, role }),
      });

      if (data.success && data.user && data.token) {
        const userData: User = {
          id: data.user._id,
          name: data.user.name,
          email: data.user.email,
          role: data.user.role,
          avatarUrl: data.user.avatarUrl || '',
          bio: data.user.bio || '',
          location: data.user.location || '',
          skills: data.user.skills || [],
          yearsExperience: data.user.yearsExperience || 0,
          averageRating: data.user.averageRating || 0,
          reviewCount: data.user.reviewCount || 0,
          createdAt: data.user.createdAt,
        };

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
      } else {
        throw new Error('Registration failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return {
    user,
    login,
    signup,
    logout,
    loading,
  };
};

export { AuthContext };