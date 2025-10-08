#!/bin/bash

# This script sets up the web development mastery platform environment.

# Update package lists
echo "Updating package lists..."
sudo apt-get update

# Install Node.js and npm
echo "Installing Node.js and npm..."
sudo apt-get install -y nodejs npm

# Install Docker
echo "Installing Docker..."
sudo apt-get install -y docker.io

# Install Docker Compose
echo "Installing Docker Compose..."
sudo apt-get install -y docker-compose

# Install necessary global npm packages
echo "Installing global npm packages..."
npm install -g create-react-app

# Navigate to the frontend directory and install dependencies
echo "Installing frontend dependencies..."
cd frontend
npm install

# Navigate to the backend directory and install dependencies
echo "Installing backend dependencies..."
cd ../backend
npm install

# Navigate back to the root directory
cd ..

# Setup complete
echo "Setup complete! You can now start the development server."