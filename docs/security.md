# Security Documentation

## Authentication
- JWT with RS256 or HS256 algorithm.
- Password hashing using `passlib` (bcrypt).

## Security Features
- **CORS**: Configurable via `BACKEND_CORS_ORIGINS`.
- **Rate Limiting**: (Planned) Integrated into middleware.
- **CSRF**: Protection for sensitive state-changing operations.
- **Headers**: Secure HTTP headers (HSTS, CSP, etc.) via FastAPI middleware.

## Reporting Vulnerabilities
Please refer to `SECURITY.md` in the root directory.
