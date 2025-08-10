#!/bin/bash

# Deployment script

# Ensure the script is run with superuser privileges
if [ "$EUID" -ne 0 ]; then
  echo "Please run as root"
  exit
fi

# Build the application
./scripts/build.sh

# Upload build to AWS S3
aws s3 cp ./build s3://your-bucket-name --recursive

# Restart services
systemctl restart your-application

# Output deployment message
echo "Deployment completed successfully!"