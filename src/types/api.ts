/**
 * @description Types and Interfaces for API Responses
 */
export interface ApiResponse<T> {
  status: string;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  total: number;
  items: T[];
}