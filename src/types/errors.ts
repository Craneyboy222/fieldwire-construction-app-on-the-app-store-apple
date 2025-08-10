/**
 * @description Error Handling Types
 */
export interface ApiError {
  statusCode: number;
  message: string;
  detail?: string;
}

export class ValidationError extends Error {
  constructor(public errors: ValidationError[]) {
    super('Validation Error');
    this.name = 'ValidationError';
  }
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export class UnauthorizedError extends Error {
  constructor(message: string = 'Unauthorized') {
    super(message);
    this.name = 'UnauthorizedError';
  }
}