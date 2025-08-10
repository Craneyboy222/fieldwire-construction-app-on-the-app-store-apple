/**
 * @description Common Utility Types
 */
export type Nullable<T> = T | null;

export type Dictionary<T> = { [key: string]: T };

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface DateRange {
  start: Date;
  end: Date;
}