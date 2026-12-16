# TEMPAT MELAKUKAN VALIDASI DARI DATA YANG DIGUNAKAN MENGGUNAKAN PYDANTIC
# MELAKUKAN ENDPOINT DARI FRONTEND DAN MENGEMBALIKAN NILAI BERDASARKAN DATA YANG DITERIMA DAN DIPROSES
import hashlib
import os
import secrets
from datetime import datetime, timedelta

from fastapi import APIRouter, Response, Request, HTTPException, Depends
from sqlalchemy.orm import Session

from app.auth.schemas import requestLogin, requestRegister, roleUser, requestVerifyRole
from app.auth.security import make_access_token, make_refresh_token, hash_password, verify_password
from app.auth.keys import private_key, public_key
from app.auth.service import check_refresh_token, check_role_user_token, make_access_token_from_from_refresh
from app.auth.depedencies import check_credential_user, check_hash_password
from app.auth.email import send_verification_email
from app.users.akun.models import Akun
from app.users.verification_email.service import create_verification_token
from argon2 import PasswordHasher

from app.database.connection import get_db

ph = PasswordHasher()

router_auth = APIRouter(prefix="/auth")


# setelah mempelajari http-only cookie, baru akan mengirim data refresh token ke sana
@router_auth.post("/login")
async def login(data: requestLogin, response: Response, db: Session = Depends(get_db)):
    try:
        
        password_database_akun = check_hash_password(db, data.username)
    
        data_verifikasi_hashing = verify_password(password_database_akun, data.password)

        print("hasil validasi data", password_database_akun)

        if data_verifikasi_hashing == True:
            data_authentication = check_credential_user(db, data.username)
    
            print("hasil authentication",data_authentication)
        
            if data_authentication['success'] == True:
                # Cek apakah email sudah diverifikasi
                user = db.query(Akun).filter_by(id=data_authentication["user_id"]).first()
                if not user or not user.is_verified:
                    raise HTTPException(
                        status_code=403,
                        detail="Email belum diverifikasi. Silakan verifikasi email Anda sebelum login."
                    )
                
                data_token = {
                    "access_token": make_access_token(private_key, data_authentication["user_id"]),
                    "refresh_token": make_refresh_token(private_key, data_authentication["user_id"])
                }
            
                response.set_cookie(
                key = "refresh_token",
                value = data_token["refresh_token"],
                    httponly = True,
                    secure = False,
                    samesite="lax",
                    max_age= 60 * 60 * 24 * 30,
                    path="/"
                    )
            
                data_check_role = check_role_user_token(db, data_token['access_token'], public_key)
                print("ini adalah id dari user", data_check_role['user_id'])
                print("ini adalah email dari user", data_authentication['email_user'])
                print("ini adalah role dari user", data_check_role['role_user'])
                return {
                    "access_token": data_token['access_token'],
                    "success": True,
                    "user_id": data_check_role['user_id'],
                    "role_user": data_check_role["role_user"],
                    "email_user": data_authentication["email_user"]
                    }
        else:
            print("data tidak ditemukan!")
            return False
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=(e))

@router_auth.post("/register")
async def register(data: requestRegister, db: Session = Depends(get_db)):
    try:
        # Cek apakah email atau username sudah terdaftar
        existing = db.query(Akun).filter(
            (Akun.email == data.email) | (Akun.username == data.username)
        ).first()

        if existing:
            raise HTTPException(
                status_code=400,
                detail="Email atau username sudah terdaftar."
            )

        hashed_password = hash_password(data.password)

        # Simpan user baru dengan is_verified=False
        new_user = Akun(
            email=data.email,
            username=data.username,
            password=hashed_password,
            role=data.role,
            is_verified=False,
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        # Buat token verifikasi email dan kirim email
        raw_token = secrets.token_urlsafe(32)
        token_hash = hashlib.sha256(raw_token.encode()).hexdigest()
        expires = datetime.utcnow() + timedelta(hours=int(os.getenv("TOKEN_EXPIRE_HOURS", 24)))

        create_verification_token(db, new_user.id, token_hash, expires)
        send_verification_email(new_user.email, raw_token)

        return {
            "success": True,
            "message": "Registrasi berhasil! Silakan cek email Anda untuk memverifikasi akun.",
        }
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
# INI DIJALANKAN KALAU TOKEN AKSES SUDAH KADARLUARSA
@router_auth.post("/refresh_token")
async def refresh_token(requests: Request, db: Session=Depends(get_db)):

    # BERISI DATA DARI REFRESH TOKEN
    try:
        data_cookie_refresh = requests.cookies.get("refresh_token")
    
        print("ini data dari refresh token",data_cookie_refresh)
        if data_cookie_refresh is None:
            raise HTTPException(status_code="401", detail="refresh_token tidak ditemukan")
        
    # KEMUDIAN PENGECEKKAN DATA DATABASE USER BERDASARKAN REFRESH TOKEN MELALUI DECODE
    
    # DAN MENGEMBALIKKAN ID DARI USER
        data_token_id_user = check_refresh_token(db, data_cookie_refresh, public_key)

        print("data role token", data_token_id_user)
        if data_token_id_user:
            new_access_token = make_access_token_from_from_refresh(private_key, data_token_id_user)
            return {"access_token": new_access_token}
        else:
            return {"error": "Invalid refresh token"}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=(e))


# MENGEMBALIKKAN ROLE DARI TOKEN
@router_auth.post("/verify_role")
async def verify_role(data: requestVerifyRole, db: Session= Depends(get_db)):
    try:
        role_token = check_role_user_token(db, data.token, public_key)
    
        return role_token
    except Exception as e:
        raise HTTPException(status_code=500, detail=(e))
