#!/bin/bash

# Database seeding script

# Seed database with initial data
npx sequelize-cli db:seed:all

# Output seeding message
echo "Database seeding completed successfully!"