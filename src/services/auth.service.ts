import { api } from '@/utils/api';
import { User, OAuthCallbackRequest, AuthResponse } from '@/types/user';

export const authService = {
  getUser: (): Promise<User> => 
    fetch('/api/users/profile')
      .then(res => res.json()),
  
  oauthCallback: (data: OAuthCallbackRequest): Promise<AuthResponse> => 
    api.post('/auth/oauth/callback', data),
  
  logout: () => {
    document.cookie = 'backend_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    window.location.href = '/api/auth/logout?returnTo=/login';
  }
};
