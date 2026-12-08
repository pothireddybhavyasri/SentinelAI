<p align="center">
  <img src="./public/readme/animated-hero.svg" alt="SentinelAI — AI Incident Response SaaS Foundation. FastAPI backend. React TypeScript frontend. Containerized stack." width="100%">
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18%20%2B%20Vite-007BA7?style=flat-square&labelColor=050505&logo=react&logoColor=F8FAFC">
  <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-Python%203.11-00A6D6?style=flat-square&labelColor=050505&logo=fastapi&logoColor=F8FAFC">
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-SQLAlchemy%20%2B%20Alembic-8B5CF6?style=flat-square&labelColor=050505&logo=postgresql&logoColor=F8FAFC">
  <img alt="Docker" src="https://img.shields.io/badge/Docker-Compose%20%2B%20CI-FF2D75?style=flat-square&labelColor=050505&logo=docker&logoColor=F8FAFC">
</p>

<h3 align="center">A production-oriented full-stack AI SaaS application foundation pairing a React 18 TypeScript SPA with an async FastAPI, PostgreSQL, and Redis backend.</h3>

<p align="center">
  <a href="#-the-problem">The problem</a> ·
  <a href="#-the-solution">The solution</a> ·
  <a href="#-how-it-works">How it works</a> ·
  <a href="#-full-stack-saas-foundation">Full-Stack SaaS Foundation</a> ·
  <a href="#-workflow">Workflow</a> ·
  <a href="#-architecture">Architecture</a> ·
  <a href="#-local-setup--usage">Setup</a>
</p>

---

## ◆ The problem

Building AI-powered incident response products from scratch often stalls on wiring authentication, database migrations, caching, structured logging, error handling, and multi-stage containers.

Teams waste early sprints rebuilding boilerplate instead of focusing on domain logic:

**How do we establish a clean, type-safe, containerized foundation from day one?**

---

## ◆ The solution

SentinelAI provides a structured monorepo foundation uniting a modern React/Vite frontend with an asynchronous FastAPI backend:

- React 18 + Vite + TypeScript frontend with Tailwind CSS, Framer Motion, Recharts, and TanStack Query
- FastAPI backend organized into `api`, `core`, `database`, `models`, `schemas`, `services`, and `middleware`
- SQLAlchemy 2.0 ORM with Alembic migrations backed by PostgreSQL
- Redis integration (`app/core/redis.py`) for caching and task queuing
- JWT authentication (`python-jose`), password hashing (`passlib[bcrypt]`), and Pydantic v2 settings validation
- Dev, base, and production Dockerfiles plus `docker-compose*.yml` and GitHub Actions CI

```text
React 18 SPA (DashboardLayout)
       ↓
Axios + TanStack Query
       ↓
FastAPI Router (/api/v1 & /health)
       ↓
Middleware, JWT Security & Pydantic
       ↓
SQLAlchemy 2.0 ORM -> PostgreSQL
       ↓
Redis Cache & Background Layer
```

Detailed API, architecture, security, development, and deployment guides are maintained alongside the code under `docs/`.

---

## ◆ How it works

<p align="center">
  <b>Request → Validate → Authenticate → Persist → Cache → Observe</b>
</p>

<table>
<tr>
<td width="33%" valign="top">

**Frontend SPA**

Uses React 18, React Router, Tailwind CSS, TanStack Query, Framer Motion, and Recharts under `frontend/src/`.

</td>
<td width="33%" valign="top">

**FastAPI Core**

Exposes versioned endpoints (`/api/v1`) and health checks (`app/api/health.py`) with structured logging and centralized errors.

</td>
<td width="33%" valign="top">

**Security & Config**

Validates settings via `pydantic-settings` and protects routes with JWT tokens and bcrypt hashing.

</td>
</tr>
<tr>
<td valign="top">

**Database & Migrations**

Uses SQLAlchemy 2.0 sessions (`app/database/session.py`) and Alembic migration scripts (`backend/alembic/`).

</td>
<td valign="top">

**Redis Caching**

Provides a dedicated Redis client (`app/core/redis.py`) ready for low-latency caching and task queues.

</td>
<td valign="top">

**Docker & CI/CD**

Ships `docker-compose.yml`, `docker-compose.dev.yml`, `docker-compose.prod.yml`, `.flake8`, and `.github/workflows/ci.yml`.

</td>
</tr>
</table>

---

## ◆ Full-Stack SaaS Foundation

The repository enforces separation of concerns across frontend, backend, infrastructure, and documentation:

- `backend/app/core/`: `config.py`, `errors.py`, `logging.py`, `redis.py`, and `security.py`.
- `backend/app/api/`: health endpoints and `v1` router (`endpoints/users.py`).
- `frontend/src/`: `layouts/DashboardLayout.tsx`, `pages/Home.tsx`, Vite + TypeScript build pipeline.
- Environment-specific Docker configurations for local dev and production Nginx/Python-slim builds.

```text
SentinelAI/
  ├── backend/app/ (api, core, database, middleware, models)
  ├── backend/alembic/ (schema migrations)
  ├── frontend/src/ (React 18 + Vite + Tailwind + TanStack Query)
  ├── docs/ (api, architecture, deployment, security)
  └── docker-compose*.yml + .github/workflows/ci.yml
```

<table>
<tr>
<td width="50%" valign="top"><img src="./public/readme/feature-illustrations/fastapi-backend.svg" alt="FastAPI, Alembic & Redis" width="100%"></td>
<td width="50%" valign="top"><img src="./public/readme/feature-illustrations/react-docker.svg" alt="React 18 SPA & Containers" width="100%"></td>
</tr>
</table>

---

## ◆ Workflow

<p align="center">
  <img src="./public/readme/workflow.svg" alt="SentinelAI Workflow" width="100%">
</p>

Every request passes through structured logging middleware, Pydantic validation, and typed persistence before returning to the React dashboard.

---

## ◆ Why SentinelAI

Prototypes often skip migrations, error handling, and container parity—forcing painful rewrites later.

SentinelAI establishes a disciplined full-stack layout from sprint one.

**One monorepo. Clean service boundaries. Ready for incident intelligence.**

---

## ◆ Product

### Backend Service (`backend/`)

FastAPI application with health checks, v1 user endpoints, SQLAlchemy models, Alembic migrations, Redis core, and pytest/httpx test deps.

### Frontend Application (`frontend/`)

React 18 + TypeScript + Tailwind CSS SPA with `DashboardLayout`, React Router, TanStack Query, Framer Motion, and Recharts.

### DevOps & Docs (`docker-compose*.yml`, `docs/`)

Multi-environment Docker Compose files, `.flake8`, `pyproject.toml`, `SECURITY.md`, and architecture guides.

---

## ◆ Technology

| Layer | Technology |
| --- | --- |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, React Router |
| Data & UI | TanStack Query, Axios, Framer Motion, Recharts, Lucide |
| Backend | FastAPI, Python 3.11, Pydantic v2, Uvicorn |
| Persistence | PostgreSQL, SQLAlchemy 2.0, Alembic, Redis |
| Security & Quality | JWT (`python-jose`), bcrypt (`passlib`), Flake8, Pytest |
| DevOps | Docker, Docker Compose (base/dev/prod), GitHub Actions |

---

## ◆ Architecture

<p align="center">
  <img src="./public/readme/architecture.svg" alt="SentinelAI System Architecture" width="100%">
</p>

- Active repository branch is `sprint-1-foundation-2692954024510907784`.
- Includes dedicated `Dockerfile.dev` and `Dockerfile.prod` targets alongside `.env.example`.

---

## ◆ Local Setup & Usage

```bash
git clone https://github.com/pothireddybhavyasri/SentinelAI.git
cd SentinelAI
cp .env.example .env
docker compose up --build
```

---

## ◆ Source

[**https://github.com/pothireddybhavyasri/SentinelAI**](https://github.com/pothireddybhavyasri/SentinelAI)

---

## ◆ Built with purpose

> **Strong AI products depend on reliable engineering foundations—typed APIs, clean migrations, and reproducible containers.**

**One foundation. One containerized stack. Built for reliability.**
