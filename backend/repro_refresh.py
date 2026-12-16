"""Reproduksi alur refresh token untuk menemukan error ketika refresh halaman."""
from app.database.connection import SessionLocal
from app.auth.keys import private_key, public_key
from app.auth.security import make_refresh_token
from app.auth.service import check_refresh_token, make_access_token_from_from_refresh, check_role_user_token
import jwt

# muat semua model agar mapper (Profil, dll) ter-register seperti di app.main
import app.main.main  # noqa
import app.users.profil.models  # noqa
import app.users.akun.models  # noqa

db = SessionLocal()

# ambil user id operator (id=2)
user_id = 2

# 1) buat refresh token seperti saat login
refresh_token = make_refresh_token(private_key, user_id)
print("=== REFRESH TOKEN PAYLOAD ===")
print(jwt.decode(refresh_token, public_key, algorithms="RS256"))

# 2) panggil check_refresh_token seperti di endpoint /auth/refresh_token
rows = check_refresh_token(db, refresh_token, public_key)
print("\n=== HASIL check_refresh_token ===")
print("tipe:", type(rows))
print("nilai:", repr(rows))

# 3) buat access token baru
new_access = make_access_token_from_from_refresh(private_key, rows)
print("\n=== ACCESS TOKEN BARU PAYLOAD ===")
print(jwt.decode(new_access, public_key, algorithms="RS256"))

# 4) coba pakai access token baru (simulasi request berikutnya setelah refresh halaman)
print("\n=== PAKAI ACCESS TOKEN BARU (check_role_user_token) ===")
try:
    role = check_role_user_token(db, new_access, public_key)
    print("hasil:", role)
except Exception as e:
    print("ERROR:", type(e).__name__, e)

db.close()
