from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

from app.core.config import settings

# If running tests, we can override the database URL using pytest fixtures
engine = create_engine(
    settings.DATABASE_URL,
    # pool_pre_ping is useful to automatically reconnect when postgres restarts
    pool_pre_ping=True
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
