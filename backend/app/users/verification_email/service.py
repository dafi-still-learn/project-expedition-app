from sqlalchemy.orm import Session
from sqlalchemy import select
from app.users.verification_email.models import EmailVerificationToken
from app.users.akun.models import Akun
from datetime import datetime

def create_verification_token(db: Session, user_id: int, token_hash: str, expires_at: datetime):
    """Membuat token verifikasi email baru"""
    try:
        verify_token = EmailVerificationToken(
            user_id=user_id,
            token_hash=token_hash,
            expires_at=expires_at
        )
        db.add(verify_token)
        db.commit()
        db.refresh(verify_token)
        return verify_token
    except Exception as e:
        db.rollback()
        print(f"Error creating verification token: {e}")
        return None

def get_verification_token(db: Session, token_hash: str):
    """Mengambil token verifikasi berdasarkan hash"""
    try:
        token = db.query(EmailVerificationToken).filter_by(
            token_hash=token_hash,
            used=False
        ).first()
        return token
    except Exception as e:
        print(f"Error getting verification token: {e}")
        return None

def mark_token_as_used(db: Session, token_id: int):
    """Menandai token sebagai sudah digunakan"""
    try:
        token = db.query(EmailVerificationToken).get(token_id)
        if token:
            token.used = True
            db.commit()
            return True
        return False
    except Exception as e:
        db.rollback()
        print(f"Error marking token as used: {e}")
        return False

def verify_user_email(db: Session, user_id: int):
    """Menandai user sebagai verified"""
    try:
        user = db.query(Akun).get(user_id)
        if user:
            user.is_verified = True
            db.commit()
            return True
        return False
    except Exception as e:
        db.rollback()
        print(f"Error verifying user email: {e}")
        return False

def is_token_valid(token: EmailVerificationToken):
    """Mengecek apakah token masih valid"""
    if not token or token.used:
        return False
    if token.expires_at < datetime.utcnow():
        return False
    return True
