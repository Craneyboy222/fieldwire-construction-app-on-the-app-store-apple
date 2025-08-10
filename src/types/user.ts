/**
 * @description Types and Interfaces for User Management
 */
export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}

export type UserRole = 'Admin' | 'ProjectManager' | 'Developer' | 'Viewer';