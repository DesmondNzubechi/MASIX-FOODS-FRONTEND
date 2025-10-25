#!/bin/bash

echo "Setting up Mock API Server for Masix Foods Frontend..."
echo

echo "Installing dependencies..."
npm install express cors
npm install -D nodemon

echo
echo "Starting Mock API Server..."
echo "The server will run on http://localhost:5000"
echo "Press Ctrl+C to stop the server"
echo

node mock-server.js
