/* Constants */

export const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000/api';

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest'
}

export const MAX_UPLOAD_SIZE_MB = 10;