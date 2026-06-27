# API Documentation

## Overview
SentinelAI uses a RESTful API built with FastAPI. All API responses follow a consistent structure.

## Base URL
`http://localhost:8000/api/v1`

## Health Checks
- `GET /health`: Basic health check.
- `GET /ready`: Readiness check (includes DB and Redis connectivity).
- `GET /live`: Liveness check.

## Authentication
SentinelAI uses JWT-based authentication. Include the token in the `Authorization` header:
`Authorization: Bearer <your_token>`

## Response Structure
```json
{
  "success": true,
  "data": {},
  "error": null,
  "meta": {}
}
```

## Error Responses
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "details": {}
  }
}
```
