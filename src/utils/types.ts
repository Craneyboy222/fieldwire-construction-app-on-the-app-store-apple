export interface Project {
  id: number;
  name: string;
  description: string;
  start_date: Date;
  end_date: Date;
  status: string;
}

export interface Task {
  id: number;
  project_id: number;
  title: string;
  description: string;
  assigned_to: number;
  due_date: Date;
  status: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  role: string;
}

export interface Document {
  id: number;
  project_id: number;
  file_path: string;
  uploaded_at: Date;
}

export interface Message {
  id: number;
  project_id: number;
  sender_id: number;
  content: string;
  sent_at: Date;
}
