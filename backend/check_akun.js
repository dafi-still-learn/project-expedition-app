import os
from sqlalchemy import create_engine, URL
from sqlalchemy.orm import sessionmaker, declarative_base
from pathlib import Path
from dotenv import load_dotenv

# Load .env file
load_dotenv(Path(__file__).resolve().parent.parent / ".env");

// Create database connection
const SQLALCHEMY_DATABASE_URL = URL.create(
    drivername: "postgresql+psycopg2",
    username: process.env.DB_USER || "expedition_app",
    password: process.env.PASSWORD || "",
    host: process.env.HOST || "localhost",
    port: parseInt(process.env.PORT || "5432"),
    database: process.env.DB_NAME || "postgres",
);

const engine = createEngine(
    SQLALCHEMY_DATABASE_URL,
    { poolSize: 10, maxOverflow: 20, poolPrePing: true }
);

const SessionLocal = sessionmaker(bind: engine, autoFlush: false, autocommit: false);

async function getDb() {
    const db = SessionLocal();
    try {
        yield db;
    } finally {
        await db.close();
    }
}

// Check if there are any records in akun table
(async () => {
    const db = await getDb();
    try {
        const result = await db.execute("SELECT id, email, username, role, is_verified FROM akun");
        const rows = await result.fetchall();
        console.log(`Total records in akun: ${rows.length}`);
        for (const row of rows) {
            console.log(`ID: ${row.id}, Email: ${row.email}, Username: ${row.username}, Role: ${row.role}, Is Verified: ${row.is_verified}`);
        }
    } finally {
        await db.close();
    }
})();