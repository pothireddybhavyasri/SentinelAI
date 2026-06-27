# Architecture Overview

## System Components

### 1. Frontend (React + Vite)
- Single Page Application (SPA) built with React 18.
- Uses TypeScript for type safety.
- Tailwind CSS for utility-first styling.
- React Query for efficient data fetching and caching.
- Axios for API communication.
- Framer Motion for animations.
- Recharts for data visualization.

### 2. Backend (FastAPI)
- Asynchronous Python web framework.
- SQLAlchemy 2.0 (ORM) for database interactions.
- Alembic for database migrations.
- Pydantic V2 for data validation and settings management.
- JWT-based authentication.
- Structured into `api`, `core`, `db`, `models`, `schemas`, `services`, and `middleware`.

### 3. Database (PostgreSQL)
- Relational database for persistent storage.

### 4. Cache (Redis)
- Used for caching and potentially as a message broker for background tasks.

## Deployment

The application is containerized using Docker and orchestrated with Docker Compose.

- `frontend/Dockerfile`: Multi-stage build (Node -> Nginx).
- `backend/Dockerfile`: Multi-stage build (Python slim).
- `docker-compose.yml`: Defines all services and their interconnections.

## Environment Variables

Configuration is managed through environment variables, with `.env.example` providing a template.
