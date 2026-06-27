from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.core.redis import redis_client

router = APIRouter()

@router.get("/health", status_code=status.HTTP_200_OK)
async def health_check():
    return {"status": "healthy"}

@router.get("/ready", status_code=status.HTTP_200_OK)
async def ready_check(db: Session = Depends(get_db)):
    # Check DB
    db.execute("SELECT 1")
    # Check Redis
    redis_client.ping()
    return {"status": "ready"}

@router.get("/live", status_code=status.HTTP_200_OK)
async def live_check():
    return {"status": "live"}
