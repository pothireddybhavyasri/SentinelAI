# Development Guide

## Prerequisites
- Node.js 18+
- Python 3.11+
- Docker & Docker Compose

## Local Development

### Backend
1. Create a virtual environment: `python -m venv venv`
2. Activate: `source venv/bin/activate`
3. Install dependencies: `pip install -r backend/requirements.txt`
4. Run locally: `uvicorn app.main:app --reload` (from `backend/` directory)

### Frontend
1. Navigate to `frontend/`
2. Install: `npm install`
3. Run: `npm run dev`

## Code Quality
- **Backend**: Run `flake8`, `black`, `isort`, and `mypy`.
- **Frontend**: Run `npm run lint` and `prettier`.

## Testing
- **Backend**: `pytest`
- **Frontend**: `npm test` (if configured)
