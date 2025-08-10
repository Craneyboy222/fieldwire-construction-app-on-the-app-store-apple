import { Project, Task, User, Document, Message } from './models';

export interface ProjectRepository {
  getAllProjects(): Promise<Project[]>;
  getProjectById(id: number): Promise<Project | null>;
  createProject(project: Project): Promise<Project>;
  updateProject(id: number, project: Partial<Project>): Promise<void>;
  deleteProject(id: number): Promise<void>;
}

export interface TaskRepository {
  getAllTasks(): Promise<Task[]>;
  getTaskById(id: number): Promise<Task | null>;
  createTask(task: Task): Promise<Task>;
  updateTask(id: number, task: Partial<Task>): Promise<void>;
  deleteTask(id: number): Promise<void>;
}

export interface UserRepository {
  getAllUsers(): Promise<User[]>;
  getUserById(id: number): Promise<User | null>;
  createUser(user: User): Promise<User>;
  updateUser(id: number, user: Partial<User>): Promise<void>;
  deleteUser(id: number): Promise<void>;
}