# FILE TEMPAT MENENTUKAN FITUR APA SAJA YANG DIBERIKAN JIKA ROLE TERSEBUT ADMIN ATAU USER
import psycopg2 as ps
from sqlalchemy import select
from sqlalchemy.orm import Session
from psycopg2.extras import RealDictCursor

from app.users.akun.models import Akun
# MEMERIKASI DATA DARI DATBASE BERDASARKAN DARI LOGIN SEBELUM MEMBUAT TOKEN
def check_credential_user(db: Session, username):
    try:
        user = db.scalars(select(Akun).where(Akun.username == username)).first()
        # cursor = conn.cursor(cursor_factory=RealDictCursor)
        
        # cursor.execute("""
        # SELECT id, username, email, password
        # FROM akun
        # WHERE username = %s
        # """, (username,))
        
        # data = cursor.fetchone()
        
        if(user):
            return {
                "user_id": user.id,
                "success": True,
                "email_user": user.email
            }
        
        return False
    
    except Exception as e:
       print(e)
        
def check_hash_password(db: Session, username):
    try:
        user = db.scalars(select(Akun).where(Akun.username == username)).first()
        # cursor = conn.cursor(cursor_factory=RealDictCursor)
        
        # cursor.execute("""
        # SELECT id, email, username, password
        # FROM akun
        # WHERE username = %s
        # """, (username,))
        
        # data_password = cursor.fetchone()
        
        print("ini hashing password", user.password)
        if user is None:
            return None
                

        return user.password
    except Exception as e:
        print(e)           
        return None
