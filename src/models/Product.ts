export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
}

// Note: There is no Product model in the schema, this file would hold business logic related to products if they were part of the application.
