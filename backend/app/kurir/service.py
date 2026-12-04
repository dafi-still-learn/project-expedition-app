from sqlalchemy import select
from sqlalchemy.orm import Session
from app.kurir.models import Kurir

def input_kurir(db: Session, nama_kurir, jalur_kurir, daerah_kurir, status_kurir, nomor_hp_kurir, rating_kurir, alamat_kurir, waktu_registrasi_kurir):
    try:
        Kurir(db, nama_kurir=nama_kurir, jalur_kurir=jalur_kurir, daerah_kurir=daerah_kurir, status_kurir=status_kurir, nomor_hp_kurir=nomor_hp_kurir, rating_kurir=rating_kurir, alamat_kurir=alamat_kurir, waktu_registrasi_kurir=waktu_registrasi_kurir)
        
        return True
    
    except Exception as e:
        print(e)