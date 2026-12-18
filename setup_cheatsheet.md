# Full-Stack Setup Cheat Sheet (Python/React)

This document serves as a professional reference guide for setting up a full-stack application similar to the Expedition App.

## 1. Backend Setup (Python)

*   **Project Structure**: Keep source code in an `app/` folder. Use virtual environments (`.venv`).
*   **Database Migrations**: Use `Alembic` for database schema management.
    *   Command: `alembic init alembic`
    *   Configure `alembic.ini` to point to your database URL.
    *   Generate migration: `alembic revision --autogenerate -m "message"`
    *   Apply migration: `alembic upgrade head`
*   **Dependency Management**: Always maintain `requirements.txt`.
*   **Environment Variables**: Use `.env` files for secrets (API keys, DB URLs).
*   **Professional Practices**:
    *   Implement Pydantic models for data validation.
    *   Ensure proper error handling.
    *   Structure routes clearly by feature/module.

## 2. Frontend Setup (React)

*   **Framework**: Use Vite for fast development (`npm create vite@latest`).
*   **Project Structure**:
    *   `src/api/`: Axios configuration and API calls.
    *   `src/auth/`: Authentication context, protected routes.
    *   `src/components/`: Reusable UI components.
    *   `src/hooks/`: Custom React hooks for data fetching and state logic.
    *   `src/page/`: Main application pages.
    *   `src/services/`: Business logic/utilities specific to app features.
*   **State Management**: Use React Context for authentication and global state.
*   **Networking**: Configure Axios base instances to handle headers (JWT) and base URLs.

## 3. Workflow & Best Practices

1.  **Version Control**: Commit frequently with meaningful messages.
2.  **Environment Sync**: Keep backend and frontend environments documented (`.env.example`).
3.  **Authentication**: Implement JWT-based auth with secure cookies or Authorization headers.
4.  **Security**: Sanitize inputs, enforce CORS policies on the backend, and never expose sensitive keys in frontend code.
5.  **Documentation**: Keep `README.md` and design documents updated.
