.PHONY: help build up down restart logs clean dev prod

# Default target
help:
	@echo "MK Todo - Docker Management Commands"
	@echo ""
	@echo "Available commands:"
	@echo "  build     - Build all Docker images"
	@echo "  up        - Start all services (production)"
	@echo "  down      - Stop and remove all containers"
	@echo "  restart   - Restart all services"
	@echo "  logs      - Show logs from all services"
	@echo "  clean     - Remove all containers, images, and volumes"
	@echo "  dev       - Start development environment"
	@echo "  prod      - Start production environment"
	@echo "  db-logs   - Show database logs"
	@echo "  backend-logs - Show backend logs"
	@echo "  frontend-logs - Show frontend logs"

# Build all images
build:
	docker-compose build

# Start production environment
up:
	docker-compose up -d

# Start development environment
dev:
	docker-compose -f docker-compose.yml -f docker-compose.override.yml up -d

# Start production environment
prod:
	docker-compose up -d

# Stop all services
down:
	docker-compose down

# Restart all services
restart:
	docker-compose restart

# Show logs from all services
logs:
	docker-compose logs -f

# Show database logs
db-logs:
	docker-compose logs -f postgres

# Show backend logs
backend-logs:
	docker-compose logs -f backend

# Show frontend logs
frontend-logs:
	docker-compose logs -f frontend

# Clean everything
clean:
	docker-compose down -v --rmi all --remove-orphans
	docker system prune -f

# Initialize database
init-db:
	docker-compose exec postgres psql -U postgres -d mk_todo_db -c "SELECT 'Database ready!' as status;"

# Check service status
status:
	docker-compose ps

# Scale services (example: make scale-backend replicas=3)
scale-backend:
	docker-compose up -d --scale backend=$(replicas)

# Backup database
backup-db:
	docker-compose exec postgres pg_dump -U postgres mk_todo_db > backup_$(shell date +%Y%m%d_%H%M%S).sql

# Restore database
restore-db:
	docker-compose exec -T postgres psql -U postgres mk_todo_db < $(file)
