
import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine, URL
from sqlalchemy.orm import sessionmaker, DeclarativeBase


# Load environment variables

BASE_DIR = Path(__file__).resolve().parent.parent

load_dotenv(BASE_DIR / ".env")


# Database configuration

DATABASE_URL = URL.create(
    drivername="postgresql+psycopg",
    username=os.environ["DB_USER"],
    password=os.environ["DB_PASSWORD"],
    host=os.getenv("DB_HOST", "localhost"),
    port=int(os.getenv("DB_PORT", "5432")),
    database=os.environ["DB_NAME"]
)


# Create database engine

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
    echo=False
)


# Create database session factory

SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False
)


# Base class for database models

class Base(DeclarativeBase):
    pass


# Database session dependency

def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()
