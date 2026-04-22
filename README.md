# Task Manager API (Node.js + Express + MongoDB)

A backend learning project where I built a task manager API using Node.js, Express, and MongoDB.

This project helped me practice building a real REST API with a clean folder structure, layered architecture (route -> controller -> service -> model), custom error handling, and production-style middleware.

## What I Built

- CRUD API for tasks
- Soft delete and restore flow (instead of hard delete)
- Filtering by completion status
- Search by task name
- Sorting by one or multiple fields
- Pagination with metadata
- Request logging middleware
- Centralized error handling middleware
- CORS configuration with an allowlist
- MongoDB connection bootstrap logic

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose
- dotenv
- cors
- cookie-parser
- nodemon
- bcryptjs and jsonwebtoken (for authentication model practice)

## Project Structure

- `app.js` - app entry point and middleware wiring
- `config/` - database connection and CORS setup
- `routes/` - endpoint definitions
- `controllers/` - request/response orchestration
- `services/` - business logic and DB query composition
- `models/` - Mongoose schemas
- `middlewares/` - logger, not-found, and global error handler
- `utils/` - custom API error class

## API Endpoints

Base path: `/api/v1/tasks`

- `GET /` - get tasks (supports query params)
- `POST /` - create task
- `GET /:id` - get one task
- `PATCH /:id` - update task
- `DELETE /:id` - soft delete task (`deleteAt` is set)
- `PATCH /:id/restore` - restore a soft-deleted task

## Query Parameters (GET /api/v1/tasks)

- `completed=true|false` - filter by completion state
- `search=keyword` - case-insensitive name search
- `sort=field1,-field2` or `sort=field1,field2` - sorting
- `page=1` - page number
- `limit=10` - page size

## Task Model

Main task fields:

- `name` (required, 3-50 chars)
- `completed` (default: false)
- `priority` (enum: low, medium, high)
- `deleteAt` (null when active; date when soft-deleted)
- `createdAt`, `updatedAt` (from timestamps)

## Error Handling

The global error handler currently covers:

- Custom API errors
- Invalid MongoDB ObjectId format
- Duplicate key errors (`11000`)
- Mongoose validation errors
- JWT-related auth errors
- Generic 500 fallback

## Learning Highlights

Through building this app, I learned how to:

- Structure a Node.js backend into clear, maintainable layers
- Keep controllers thin and move data logic into services
- Design flexible list endpoints with filter/sort/pagination
- Implement soft-delete patterns and restoration workflows
- Centralize error handling for cleaner controller code
- Validate and model data with Mongoose schemas
- Configure CORS and request parsing middleware correctly
- Manage environment-based configuration with `.env`

## Setup

### 1) Install dependencies

```bash
npm install
```

### 2) Create environment variables

Add a `.env` file in the project root:

```env
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_jwt_secret>
JWT_LIFETIME=1d
```

### 3) Run the server

```bash
npm start
```

Server starts on `http://localhost:3000` after MongoDB is connected.

## Example Requests

Create task:

```http
POST /api/v1/tasks
Content-Type: application/json

{
  "name": "Ship README",
  "priority": "high"
}
```

Get paginated tasks:

```http
GET /api/v1/tasks?completed=false&search=read&sort=priority,-createdAt&page=1&limit=5
```

Soft delete task:

```http
DELETE /api/v1/tasks/6807f0f0f0f0f0f0f0f0f0f0
```

Restore task:

```http
PATCH /api/v1/tasks/6807f0f0f0f0f0f0f0f0f0f0/restore
```

## Next Improvements

- Add auth routes and protect task endpoints with JWT middleware
- Add request body validation middleware (Joi/Zod/express-validator)
- Add unit/integration tests (Jest + Supertest)
- Add API docs (OpenAPI/Swagger)
- Add not-found middleware registration in `app.js`

---

Built as a learning project to strengthen backend API fundamentals in Node.js.
