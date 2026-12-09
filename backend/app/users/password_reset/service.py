from sqlalchemy.orm import Session
from app.users.password_reset.models import PasswordResetToken
from app.users.akun.models import Akun
from datetime import datetime

def create_reset_token(db: Session, user_id: int, token_hash: str, expires_at: datetime):
    """Membuat token reset password baru"""
    try:
        # Invalidate token lama jika ada
        db.query(PasswordResetToken).filter_by(user_id=user_id, used=False).update({"used": True})
        
        reset_token = PasswordResetToken(
            user_id=user_id,
            token_hash=token_hash,
            expires_at=expires_at
        )
        db.add(reset_token)
        db.commit()
        db.refresh(reset_token)
        return reset_token
    except Exception as e:
        db.rollback()
        print(f"Error creating reset token: {e}")
        return None

def get_reset_token(db: Session, token_hash: str):
    """Mengambil token reset berdasarkan hash"""
    try:
        token = db.query(PasswordResetToken).filter_by(
            token_hash=token_hash,
            used=False
        ).first()
        return token
    except Exception as e:
        print(f"Error getting reset token: {e}")
        return None

def mark_reset_token_as_used(db: Session, token_id: int):
    """Menandai token reset sebagai sudah digunakan"""
    try:
        token = db.query(PasswordResetToken).get(token_id)
        if token:
            token.used = True
            db.commit()
            return True
        return False
    except Exception as e:
        db.rollback()
        print(f"Error marking reset token as used: {e}")
        return False

def update_user_password(db: Session, user_id: int, new_password_hash: str):
    """Mengupdate password user"""
    try:
        user = db.query(Akun).get(user_id)
        if user:
            user.password = new_password_hash
            db.commit()
            return True
        return False
    except Exception as e:
        db.rollback()
        print(f"Error updating password: {e}")
        return False

def is_reset_token_valid(token: PasswordResetToken):
    """Mengecek apakah token reset masih valid"""
    if not token or token.used:
        return False
    if token.expires_at < datetime.utcnow():
        return False
    return True
