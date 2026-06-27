from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.v1.api import api_router
from app.api.health import router as health_router
from app.core.logging import setup_logging
from app.middleware.logging import LoggingMiddleware
from app.core.errors import global_exception_handler

def get_application() -> FastAPI:
    setup_logging()
    _app = FastAPI(
        title=settings.PROJECT_NAME,
        openapi_url=f"{settings.API_V1_STR}/openapi.json"
    )

    # Middleware
    _app.add_middleware(
        CORSMiddleware,
        allow_origins=[str(origin) for origin in settings.BACKEND_CORS_ORIGINS],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    _app.add_middleware(LoggingMiddleware)

    # Exception Handlers
    _app.add_exception_handler(Exception, global_exception_handler)

    # Routers
    _app.include_router(health_router, tags=["health"])
    _app.include_router(api_router, prefix=settings.API_V1_STR)

    return _app

app = get_application()
