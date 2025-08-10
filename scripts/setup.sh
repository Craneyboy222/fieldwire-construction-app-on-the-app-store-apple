#!/bin/bash

# Setup script

# Ensure the script is run with superuser privileges
if [ "$EUID" -ne 0 ]; then
  echo "Please run as root"
  exit
fi

# Update system packages
apt-get update && apt-get upgrade -y

# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_16.x | bash -
apt-get install -y nodejs

# Install PostgreSQL
apt-get install -y postgresql postgresql-contrib

# Install AWS CLI
apt-get install -y awscli

# Install other dependencies
yarn install

# Set up environment variables
cp .env.example .env

# Create database and user
sudo -u postgres psql -c "CREATE DATABASE enterprise_app;"
sudo -u postgres psql -c "CREATE USER app_user WITH PASSWORD 'securepassword';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE enterprise_app TO app_user;"

# Run database migrations
./scripts/migrate.sh

# Seed the database
./scripts/seed.sh

# Output completion message
echo "Setup completed successfully!"