export interface User {
  id: string;
  auth0Id: string;
  email: string;
  name: string;
  picture: string;
  trelloMemberId: string | null;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface OAuthCallbackRequest {
  sub: string;
  email: string;
  name: string;
  picture: string;
  given_name: string;
  family_name: string;
  email_verified: boolean;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}
