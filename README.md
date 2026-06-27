# SentinelAI

Production-grade AI SaaS application foundation.

## Tech Stack

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Routing:** React Router
- **Data Fetching:** React Query (TanStack Query)
- **HTTP Client:** Axios
- **Animations:** Framer Motion
- **Charts:** Recharts

### Backend
- **Framework:** FastAPI
- **Language:** Python 3.11
- **ORM:** SQLAlchemy
- **Migrations:** Alembic
- **Validation:** Pydantic
- **Auth:** JWT

### Database & Cache
- **Primary Database:** PostgreSQL
- **Caching/Task Queue:** Redis

### Deployment & DevOps
- **Containerization:** Docker, Docker Compose
- **CI/CD:** GitHub Actions

## Project Structure

```text
.
├── backend/            # FastAPI application
├── frontend/           # React application
├── docker/             # Docker configuration files
├── docs/               # Documentation
└── .github/            # GitHub Actions and workflows
```

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local frontend development)
- Python 3.11+ (for local backend development)

### Local Setup

1. Clone the repository
2. Copy `.env.example` to `.env`
3. Run `docker-compose up --build`
