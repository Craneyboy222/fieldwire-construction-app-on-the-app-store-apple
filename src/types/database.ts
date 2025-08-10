export interface DatabaseConfig {
  connectionString: string;
  ssl: boolean;
}

export interface QueryResult<T> {
  rows: T[];
  rowCount: number;
}