import os
from sqlalchemy import create_engine, URL
from sqlalchemy.orm import sessionmaker, declarative_base
from pathlib import Path
from dotenv import load_dotenv

# Load .env file
load_dotenv(Path(__file__).resolve().parent.parent / ".env")

# Create database connection
SQLALCHEMY_DATABASE_URL = URL.create(
    drivername="postgresql+psycopg2",
    username=os.environ.get("DB_USER", "expedition_app"),
    password=os.environ.get("PASSWORD", ""),
    host=os.environ.get("HOST", "localhost"),
    port=int(os.environ.get("PORT", 5432)),
    database=os.environ.get("DB_NAME", "postgres"),
)

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    pool_size=10,
    max_overflow=20,
    pool_pre_ping=True
)

SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Check if there are any records in akun table
db = SessionLocal()
try:
    result = db.execute("SELECT id, email, username, role, is_verified FROM akun")
    rows = result.fetchall()
    print(f"Total records in akun: {len(rows)}")
    for row in rows:
        print(f"ID: {row.id}, Email: {row.email}, Username: {row.username}, Role: {row.role}, Is Verified: {row.is_verified}")
finally:
    db.close()