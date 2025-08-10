#!/bin/bash

# Database migration script

# Run database migrations
npx sequelize-cli db:migrate

# Output migration message
echo "Database migrations completed successfully!"