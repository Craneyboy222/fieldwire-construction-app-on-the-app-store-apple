/**
 * @description Types and Interfaces for Authentication
 */
export interface AuthPayload {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface JwtPayload {
  userId: number;
  username: string;
  role: UserRole;
  iat: number;
  exp: number;
}