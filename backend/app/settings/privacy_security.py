from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database.connection import get_db
from app.users.akun.models import Akun

router_privacy_security = APIRouter(prefix="/settings/privacy&security", tags=["Settings - Privacy & Security"])

@router_privacy_security.get("/email")
def verifikasi_email(email: str, db: Session = Depends(get_db)):
    
    try:
        rows = db.execute(select(Akun).where(Akun.email == email)).fetchall()
    
        if not rows:
            return {"message": "Email tidak ditemukan."}
    
        return {"message": "Email ditemukan.", "success": True}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))