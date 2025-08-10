/**
 * @description Types for Validation Schemas
 */
export interface ValidationError {
  field: string;
  message: string;
}

export type Validator<T> = (data: T) => ValidationError[];

export interface ValidationSchema {
  [key: string]: (value: any) => boolean;
}