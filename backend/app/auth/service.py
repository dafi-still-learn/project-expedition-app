# MEMBUAT FITUR YANG BERHUBUNGNA DENGAN TOKEN SEPERTI REFRESH TOKEN DAN VERIFIKASI TOKEN
from fastapi import HTTPException
from jwt.exceptions import ExpiredSignatureError, InvalidTokenError
import jwt
from time import time
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.users.akun.models import Akun

# dijalankna ketika token access sudah expired, maka akan membuat token baru dengan menggunakan refresh token
# INI BERFUNGSI SEBAGAI TEMPAT PENGECEKKAN ID, MELALUI PEMILHAN ID DARI DATA TOKEN REFRESH
def check_refresh_token(db: Session, refreh_token, public_key):
    data_token = jwt.decode(refreh_token, public_key, algorithms="RS256")

    if data_token:
        try:
            print("ini data token", data_token)
            sub_data = data_token['sub']
            user_id = int(sub_data)
            print("isi id user ", user_id)

            rows = db.execute(select(Akun).where(Akun.id == user_id)).mappings().first()

            print("INI DATA ID DARI REFRESH TOKEN", rows)
            if rows is None:
                print("data tidak ditemukan")
            else:
                return user_id

        except Exception as e:
            print(e)


def make_access_token_from_from_refresh(private_key, id_user):
    # if isinstance(id_user, list) and len(id_user) > 0:
    #     user_id_murni = id_user[0][0]
    # else:
    #     user_id_murni = id_user
        
    payload = {
        'sub': str(id_user),
        'iat': time(),
        'type': 'access',
        'exp': time() + 900
    }

    access_token = jwt.encode(payload, private_key, algorithm="RS256")

    return access_token

def make_access_token(private_key):
    data_token = check_refresh_token

    payload = {
        'sub': data_token["user_id"],
        'iat': time(),
        'type': 'access',
        'exp': time() + 900
    }

    access_token = jwt.encode(payload, private_key, algorithm="RS256")

    return access_token

def verify_access_token(db: Session, access_token, public_key):
    try:
        data_token = jwt.decode(access_token, public_key, algorithms="RS256")
    except ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token sudah kedaluwarsa")          
    except InvalidTokenError:
        raise HTTPException(status_code=401, detail="Token tidak valid")
    except Exception as e:
        # Log error untuk debugging, lalu beri respons umum
        print(f"Unexpected error in verify_access_token: {e}")
        raise HTTPException(
            status_code=500,
            detail="Terjadi error pada verifikasi token"
        )


    rows = db.execute(select(Akun).where(Akun.id == data_token['sub'])).first()

    if rows:
        return data_token
    else:
        print("data tidak ditemukan")
        raise HTTPException(status_code=401, detail="Token Invalid")
       
    
            
def check_role_user_token(db: Session, access_token, public_key):
    data_token = jwt.decode(access_token, public_key, algorithms=["RS256"])
    
    print("isi dari data_token", data_token)
    if data_token:
        try:
            rows = db.scalars(select(Akun).where(Akun.id == data_token['sub'])).first()
            # cursor.execute("""
            # SELECT role
            # FROM akun
            # WHERE id = %s
            # """, (data_token['sub'],))
   
            # user = cursor.fetchall()
   
            if rows:
                print("ini isi data token", rows.password)
                return {
                    "role_user": rows.role,
                    "user_id": rows.id
                }
            else:
                   print("data tidak ditemukan")
        except Exception as e:
               print(e)
            