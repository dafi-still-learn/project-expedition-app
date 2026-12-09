import hashlib
import os
import secrets
from datetime import datetime, timedelta

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.auth.email import send_password_reset_email
from app.auth.security import hash_password
from app.database.connection import get_db
from app.users.akun.models import Akun
from app.users.password_reset.schemas import (
    requestForgotPassword,
    requestResetPassword,
)
from app.users.password_reset.service import (
    create_reset_token,
    get_reset_token,
    is_reset_token_valid,
    mark_reset_token_as_used,
    update_user_password,
)

router_password_reset = APIRouter(prefix="/auth", tags=["Auth - Password Reset"])


@router_password_reset.post("/forgot-password")
async def forgot_password(
    data: requestForgotPassword, db: Session = Depends(get_db)
):
    """
    Menerima request reset password dari frontend.
    Selalu membalas pesan yang sama agar tidak bocor
    apakah email terdaftar atau tidak.
    """
    generic_response = {
        "success": True,
        "message": (
            "Jika email terdaftar, instruksi reset password "
            "telah dikirim ke email Anda."
        ),
    }

    user = db.query(Akun).filter_by(email=data.email).first()

    if not user:
        return generic_response

    raw_token = secrets.token_urlsafe(32)
    token_hash = hashlib.sha256(raw_token.encode()).hexdigest()
    minutes = int(os.getenv("RESET_PASSWORD_EXPIRE_MINUTES", 30))
    expires_at = datetime.utcnow() + timedelta(minutes=minutes)

    reset_token = create_reset_token(db, user.id, token_hash, expires_at)

    if reset_token:
        send_password_reset_email(user.email, raw_token)

    return generic_response


@router_password_reset.post("/reset-password")
async def reset_password(
    data: requestResetPassword, db: Session = Depends(get_db)
):
    """Menerima token dari link email + password baru lalu menyimpannya."""
    token_hash = hashlib.sha256(data.token.encode()).hexdigest()

    token = get_reset_token(db, token_hash)

    if not is_reset_token_valid(token):
        raise HTTPException(
            status_code=400,
            detail="Token reset tidak valid atau sudah kedaluwarsa.",
        )

    new_password_hash = hash_password(data.new_password)

    success_password = update_user_password(db, token.user_id, new_password_hash)
    success_token = mark_reset_token_as_used(db, token.id)

    if success_password and success_token:
        return {
            "success": True,
            "message": "Password berhasil diubah. Silakan login kembali.",
        }

    raise HTTPException(status_code=400, detail="Gagal mereset password.")
