# Full-Stack CRUD Application

This is a full-stack CRUD (Create, Read, Update, Delete) application built with:
- Backend: Go Fiber and PostgreSQL
- Frontend: React TypeScript and Tailwind CSS

## Prerequisites

1. Go 1.16 or later
2. Node.js 14 or later
3. PostgreSQL

## Setup

### Database Setup

1. Create a PostgreSQL database:
```sql
CREATE DATABASE crud_db;
```

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install Go dependencies:
```bash
go mod tidy
```

3. Create a .env file (already done) or update the existing one with your database credentials.

4. Run the backend server:
```bash
go run main.go
```

The server will start at http://localhost:8000

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at http://localhost:5173

## Features

- Create new items
- Read existing items
- Update items
- Delete items
- Responsive design with Tailwind CSS
- Type-safe with TypeScript
- RESTful API with Go Fiber
- PostgreSQL database with GORM
