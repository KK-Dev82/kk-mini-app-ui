export const APP_CONFIG = {
  API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api',
  APP_NAME: 'WLB App',
  CHECK_IN_RADIUS: 100, // meters
} as const;
