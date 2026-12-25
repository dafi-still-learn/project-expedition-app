# TEMPAT BERBAGAI MACAM FITUR DARI USER, SEPERTI EDIT PROFIL, CHANGE PASSWORD, PROFIL
from sqlalchemy import select, update
from sqlalchemy.orm import Session
from app.users.profil.models import Profil

def input_user_profil(db: Session, user_id, email_user, nama_user, nama_panggilan, tanggal_lahir_user, nomor_hp_user, alamat_sekarang, penempatan, jabatan_sekarang):
 
    profil = Profil(user_id = user_id, email = email_user, nama_user = nama_user, nama_panggilan = nama_panggilan, tanggal_lahir_user = tanggal_lahir_user, nomor_hp_user = nomor_hp_user, alamat_sekarang = alamat_sekarang, penempatan = penempatan, jabatan_sekarang = jabatan_sekarang)
    
    db.add(profil)
    db.commit()
    db.refresh(profil)
    
    return {
        "email_user": email_user,
        "nama_user": nama_user,
        "nama_panggilan": nama_panggilan,
        "tanggal_lahir_user": tanggal_lahir_user,
        "nomor_hp_user": nomor_hp_user,
        "alamat_sekarang": alamat_sekarang,
        "penempatan": penempatan,
        "jabatan_sekarang": jabatan_sekarang,
        "success": True
    }
def check_data_profil(db: Session, user_id: str):
    rows = db.scalars(select(Profil).where(Profil.user_id == user_id)).first()
    
    if rows is None:
        return False
    
    return {
            "email_user": rows.email,
            "nama_user": rows.nama_user,
                "nama_panggilan": rows.nama_panggilan,
                "tanggal_lahir_user": rows.tanggal_lahir_user,
                "nomor_hp_user": rows.nomor_hp_user,
                "alamat_sekarang": rows.alamat_sekarang,
                "penempatan": rows.penempatan,
                "jabatan_sekarang": rows.jabatan_sekarang,
                "success": True
            
    }

def update_user_profil(db: Session, user_id, email_user, nama_user, nama_panggilan, tanggal_lahir_user, nomor_hp_user, alamat_sekarang, penempatan, jabatan_sekarang):
    # Ambil data lama dulu
    profil = db.scalars(select(Profil).where(Profil.user_id == user_id)).first()
    
    if profil is None:
        return {"success": False, "message": "Profil tidak ditemukan"}
    
    # Update kolom-kolom
    profil.email = email_user
    profil.nama_user = nama_user
    profil.nama_panggilan = nama_panggilan
    profil.tanggal_lahir_user = tanggal_lahir_user
    profil.nomor_hp_user = nomor_hp_user
    profil.alamat_sekarang = alamat_sekarang
    profil.penempatan = penempatan
    profil.jabatan_sekarang = jabatan_sekarang
    
    db.commit()
    db.refresh(profil)
    
    return {
        "success": True,
        "email_user": profil.email,
        "nama_user": profil.nama_user,
        "nama_panggilan": profil.nama_panggilan,
        "tanggal_lahir_user": profil.tanggal_lahir_user,
        "nomor_hp_user": profil.nomor_hp_user,
        "alamat_sekarang": profil.alamat_sekarang,
        "penempatan": profil.penempatan,
        "jabatan_sekarang": profil.jabatan_sekarang,
    }