import { apiClient } from '@/lib/api-client';
import { User } from '@/types/user';

export const authService = {
  getUser: () => apiClient.get<User>('/auth/me'),
  
  logout: () => {
    localStorage.removeItem('access_token');
    window.location.href = '/api/auth/logout?returnTo=/login';
  }
};
