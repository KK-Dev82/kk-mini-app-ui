import { handleAuth, handleCallback } from '@auth0/nextjs-auth0';
import { NextRequest } from 'next/server';
import { authService } from '@/services/auth.service';

export const GET = handleAuth({
  callback: handleCallback({
    afterCallback: async (req: NextRequest, session) => {
      if (session.user) {
        try {
          // ยิง callback ไปยัง backend
          const response = await authService.oauthCallback({
            sub: session.user.sub,
            email: session.user.email,
            name: session.user.name,
            picture: session.user.picture,
            given_name: session.user.given_name || '',
            family_name: session.user.family_name || '',
            email_verified: session.user.email_verified || false
          });
          
          // เก็บ token ใน session หรือ cookie
          if (response.access_token) {
            session.accessToken = response.access_token;
          }
        } catch (error) {
          console.error('OAuth callback error:', error);
        }
      }
      return session;
    }
  })
});