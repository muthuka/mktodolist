# MK To do

A simple and elegant todo list application built with Node.js backend, React frontend, Material UI, and PostgreSQL database.

## Features

- 🍊 Beautiful orange-themed Material UI design
- 📝 Create, read, update, and delete todos
- ✅ Mark todos as complete/incomplete
- 🗄️ PostgreSQL database for data persistence
- 🔄 Real-time updates
- �� Responsive design
- 🐳 Docker support for easy deployment

## Tech Stack

### Backend
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- CORS

### Frontend
- React.js
- Material UI
- Axios for API calls

## Prerequisites

- Docker and Docker Compose
- Node.js (v14 or higher) - for local development
- PostgreSQL database - for local development

## Quick Start with Docker

### 1. Clone the repository
```bash
git clone <repository-url>
cd mk-todo
```

### 2. Start the application
```bash
# Build and start all services
make build
make up

# Or use docker-compose directly
docker-compose up -d
```

### 3. Access the application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Database: localhost:5433

## Docker Commands

### Using Makefile (Recommended)
```bash
# Show all available commands
make help

# Start development environment
make dev

# Start production environment
make prod

# View logs
make logs

# Stop all services
make down

# Clean everything
make clean
```

### Using Docker Compose directly
```bash
# Start all services
docker-compose up -d

# Start with development overrides
docker-compose -f docker-compose.yml -f docker-compose.override.yml up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild images
docker-compose build --no-cache
```

## Local Development Setup

### 1. Install dependencies
```bash
npm run install-all
```

### 2. Set up PostgreSQL database
- Create a new PostgreSQL database
- Update the database configuration in `backend/config/database.js`

### 3. Set up environment variables
- Copy `backend/env.example` to `backend/.env`
- Update the database connection details

### 4. Run database migrations
```bash
cd backend
npm run migrate
```

### 5. Start the application
```bash
# Development mode (both backend and frontend)
npm run dev

# Or start individually
npm run server  # Backend on port 5000
npm run client  # Frontend on port 3000
```

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo
- `PATCH /api/todos/:id/toggle` - Toggle todo completion

## Project Structure

```
mk-todo/
├── backend/              # Node.js/Express backend
│   ├── config/          # Database configuration
│   ├── controllers/     # API controllers
│   ├── models/          # Sequelize models
│   ├── routes/          # API routes
│   └── server.js        # Main server file
├── frontend/            # React frontend
│   ├── public/          # Static files
│   ├── src/             # React source code
│   │   ├── components/  # React components
│   │   └── services/    # API services
│   └── package.json
├── docker-compose.yml   # Docker orchestration
├── Dockerfile*          # Docker configurations
├── Makefile            # Convenient commands
└── README.md
```

## Environment Variables

### Backend (.env)
```env
DB_HOST=localhost
DB_PORT=5433
DB_NAME=mk_todo_db
DB_USER=postgres
DB_PASSWORD=your_password
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Database Management

### Backup database
```bash
make backup-db
```

### Restore database
```bash
make restore-db file=backup_file.sql
```

### Connect to database
```bash
docker-compose exec postgres psql -U postgres -d mk_todo_db
# Or connect from host: psql -h localhost -p 5433 -U postgres -d mk_todo_db
```

## Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Check what's using the port
   lsof -i :5000
   lsof -i :3000
   
   # Kill the process or change ports in docker-compose.yml
   ```

2. **Database connection issues**
   ```bash
   # Check if database is running
   docker-compose ps
   
   # Check database logs
   make db-logs
   ```

3. **Build issues**
   ```bash
   # Clean and rebuild
   make clean
   make build
   ```

### Health Checks
- Backend: http://localhost:5000/health
- Frontend: http://localhost:3000
- Database: `docker-compose exec postgres pg_isready -U postgres`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License
