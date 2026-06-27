# Deployment Documentation

## Docker Orchestration
The application is orchestrated using Docker Compose.

### Environments
- **Development**: Uses `docker-compose.dev.yml` with hot-reloading.
- **Production**: Uses `docker-compose.prod.yml` with optimized multi-stage builds.

## Deployment Steps

1. **Environment Setup**
   Copy `.env.example` to `.env` and fill in the required values.

2. **Run with Docker Compose**
   ```bash
   docker-compose -f docker-compose.prod.yml up --build -d
   ```

## Infrastructure
- **Frontend**: Nginx serving static assets.
- **Backend**: Uvicorn running FastAPI.
- **Database**: PostgreSQL 15.
- **Cache**: Redis 7.
