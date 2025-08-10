export type UserRole = 'Admin' | 'ProjectManager' | 'TeamMember';

export interface Project {
  id: number;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  status: string;
}

export interface Task {
  id: number;
  projectId: number;
  title: string;
  description: string;
  assignedTo: number;
  dueDate: Date;
  status: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}

export interface Document {
  id: number;
  projectId: number;
  filePath: string;
  uploadedAt: Date;
}

export interface Message {
  id: number;
  projectId: number;
  senderId: number;
  content: string;
  sentAt: Date;
};