#!/bin/bash

# This script automates the deployment process for the web development mastery platform.

# Exit immediately if a command exits with a non-zero status
set -e

# Define environment variables
ENV_FILE=".env"
if [ -f $ENV_FILE ]; then
    export $(cat $ENV_FILE | xargs)
fi

# Build the frontend
echo "Building the frontend..."
cd frontend
npm install
npm run build
cd ..

# Build the backend
echo "Building the backend..."
cd backend
npm install
cd ..

# Deploy the application
echo "Deploying the application..."
# Here you can add commands to deploy your application, e.g., to a cloud provider or server
# Example: 
# scp -r frontend/build user@server:/path/to/deploy
# ssh user@server 'pm2 restart app'

echo "Deployment completed successfully!"