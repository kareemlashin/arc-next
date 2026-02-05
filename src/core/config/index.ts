export const APP_CONFIG = {
  name: 'Arc Next',
  version: '1.0.0',
  description: 'Professional Next.js Application',
  author: 'Arc Team',
} as const;

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  timeout: 30000,
  retryAttempts: 3,
} as const;

export const AUTH_CONFIG = {
  tokenKey: 'arc_token',
  refreshTokenKey: 'arc_refresh_token',
  userKey: 'arc_user',
  sessionDuration: 60 * 60 * 24, // 24 hours
} as const;

export const PAGINATION_CONFIG = {
  defaultPage: 1,
  defaultPageSize: 10,
  pageSizeOptions: [10, 25, 50, 100],
} as const;
