-- Initialize the database
-- This script runs when the PostgreSQL container starts for the first time

-- Create the database if it doesn't exist
SELECT 'CREATE DATABASE mk_todo_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'mk_todo_db')\gexec

-- Connect to the database
\c mk_todo_db;

-- Create extensions if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Grant permissions
GRANT ALL PRIVILEGES ON DATABASE mk_todo_db TO postgres;

-- Create a simple table to test the connection (will be replaced by Sequelize)
CREATE TABLE IF NOT EXISTS test_connection (
    id SERIAL PRIMARY KEY,
    message VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert a test record
INSERT INTO test_connection (message) VALUES ('Database initialized successfully!')
ON CONFLICT DO NOTHING;
