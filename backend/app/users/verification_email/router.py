import hashlib
import os
import secrets
from datetime import datetime, timedelta

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.auth.email import send_verification_email
from app.database.connection import get_db
from app.users.akun.models import Akun
from app.users.verification_email.schemas import (
    requestResendVerification,
    requestVerifyEmail,
)
from app.users.verification_email.service import (
    create_verification_token,
    get_verification_token,
    is_token_valid,
    mark_token_as_used,
    verify_user_email,
)

router_verification_email = APIRouter(prefix="/auth", tags=["Auth - Email Verification"])


def _generate_token():
    raw_token = secrets.token_urlsafe(32)
    token_hash = hashlib.sha256(raw_token.encode()).hexdigest()
    return raw_token, token_hash


@router_verification_email.post("/verify-email")
async def verify_email(data: requestVerifyEmail, db: Session = Depends(get_db)):
    """
    Endpoint yang dipanggil ketika user mengklik link verifikasi
    dari email (dikirim dari frontend Vercel).
    """
    token_hash = hashlib.sha256(data.token.encode()).hexdigest()

    token = get_verification_token(db, token_hash)

    if not is_token_valid(token):
        raise HTTPException(
            status_code=400,
            detail="Token verifikasi tidak valid atau sudah kedaluwarsa.",
        )

    success_user = verify_user_email(db, token.user_id)
    success_token = mark_token_as_used(db, token.id)

    if success_user and success_token:
        return {
            "success": True,
            "message": "Email berhasil diverifikasi! Silakan login.",
        }

    raise HTTPException(status_code=400, detail="Gagal memverifikasi email.")


@router_verification_email.post("/resend-verification")
async def resend_verification(
    data: requestResendVerification, db: Session = Depends(get_db)
):
    """Kirim ulang link verifikasi ke email user."""
    user = db.query(Akun).filter_by(email=data.email).first()

    generic_response = {
        "success": True,
        "message": (
            "Jika email terdaftar dan belum diverifikasi, "
            "link verifikasi telah dikirim ke email Anda."
        ),
    }

    if not user or user.is_verified:
        return generic_response

    raw_token, token_hash = _generate_token()
    hours = int(os.getenv("TOKEN_EXPIRE_HOURS", 24))
    expires_at = datetime.utcnow() + timedelta(hours=hours)

    create_verification_token(db, user.id, token_hash, expires_at)
    send_verification_email(user.email, raw_token)

    return generic_response
