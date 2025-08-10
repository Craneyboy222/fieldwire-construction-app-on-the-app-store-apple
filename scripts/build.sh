#!/bin/bash

# Build script

# Build frontend assets
npm run build:frontend

# Build backend
npm run build:backend

# Build mobile application
npm run build:mobile

# Output build completion message
echo "Build completed successfully!"