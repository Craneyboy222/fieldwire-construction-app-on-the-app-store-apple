/* Configuration */

import dotenv from 'dotenv';
dotenv.config();

export const getConfig = () => ({
  apiBaseUrl: process.env.API_BASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  dbConnectionString: process.env.DB_CONNECTION_STRING
});