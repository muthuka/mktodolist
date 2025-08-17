#!/bin/bash

# MK Todo - Setup Script
# This script helps you set up the MK Todo application with Docker

set -e

echo "🚀 MK Todo - Setup Script"
echo "=========================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    echo "   Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    echo "   Visit: https://docs.docker.com/compose/install/"
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"

# Check if ports are available
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo "⚠️  Port $port is already in use. Please stop the service using this port."
        return 1
    fi
    return 0
}

echo "🔍 Checking if required ports are available..."
check_port 3000 || exit 1
check_port 5000 || exit 1
check_port 5432 || exit 1
echo "✅ All required ports are available"

# Build and start the application
echo "🏗️  Building Docker images..."
docker-compose build

echo "🚀 Starting the application..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 10

# Check if services are running
echo "🔍 Checking service status..."
if docker-compose ps | grep -q "Up"; then
    echo "✅ All services are running!"
else
    echo "❌ Some services failed to start. Check logs with: docker-compose logs"
    exit 1
fi

# Show service URLs
echo ""
echo "🎉 Setup complete! Your MK Todo application is ready:"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:5000"
echo "🗄️  Database: localhost:5432"
echo ""
echo "📋 Useful commands:"
echo "   View logs: make logs"
echo "   Stop services: make down"
echo "   Restart services: make restart"
echo "   Clean everything: make clean"
echo ""
echo "🔗 Health checks:"
echo "   Backend: http://localhost:5000/health"
echo "   Frontend: http://localhost:3000"
echo ""

# Optional: Open the application in browser
if command -v open &> /dev/null; then
    echo "🌐 Opening application in browser..."
    open http://localhost:3000
elif command -v xdg-open &> /dev/null; then
    echo "🌐 Opening application in browser..."
    xdg-open http://localhost:3000
fi
