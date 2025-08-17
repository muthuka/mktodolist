# MK To do

A simple and elegant todo list application built with Node.js backend, React frontend, Material UI, and PostgreSQL database.

## Features

- ✨ Modern Material UI design
- 📝 Create, read, update, and delete todos
- ✅ Mark todos as complete/incomplete
- 🗄️ PostgreSQL database for data persistence
- 🔄 Real-time updates
- 📱 Responsive design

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

- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mk-todo
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up PostgreSQL database**
   - Create a new PostgreSQL database
   - Update the database configuration in `backend/config/database.js`

4. **Set up environment variables**
   - Copy `.env.example` to `.env` in the backend directory
   - Update the database connection details

5. **Run database migrations**
   ```bash
   cd backend
   npm run migrate
   ```

## Running the Application

### Development Mode
```bash
npm run dev
```
This will start both the backend server (port 5000) and frontend development server (port 3000).

### Production Mode
```bash
npm run build
npm start
```

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Project Structure

```
mk-todo/
├── backend/          # Node.js/Express backend
├── frontend/         # React frontend
├── package.json      # Root package.json
└── README.md         # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License
