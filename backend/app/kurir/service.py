from sqlalchemy import select
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.kurir.models import Kurir
from decimal import Decimal

def input_kurir(db: Session, nama_kurir, jalur_kurir, daerah_kurir, status_kurir, nomor_hp_kurir, rating_kurir, alamat_kurir, waktu_registrasi_kurir):
    try:
        new_kurir = Kurir(nama_kurir=nama_kurir, jalur_kurir=jalur_kurir, daerah_kurir=daerah_kurir, status_kurir=status_kurir, nomor_hp_kurir=nomor_hp_kurir, rating_kurir=rating_kurir, alamat_kurir=alamat_kurir, waktu_registrasi_kurir=waktu_registrasi_kurir)
        
        db.add(new_kurir)
        db.commit()
        return True
    
    except Exception as e:
        print(e)
        
def validateUserKurir(db: Session, nama_kurir):
    try:
        data_kurir = db.scalar(select(Kurir).where(Kurir.nama_kurir == nama_kurir))
        
        if data_kurir is None:
            return False
        
        return True
    except Exception as e:
        print(e)
        
def get_data_all_kurir(db:Session):
    try:
        rows = db.execute(select(Kurir.id, Kurir.nama_kurir, Kurir.jalur_kurir, Kurir.daerah_kurir, Kurir.status_kurir, Kurir.status_kurir, Kurir.nomor_hp_kurir, Kurir.rating_kurir, Kurir.alamat_kurir, Kurir.waktu_registrasi_kurir)).mappings().all()
        
        data = [
                        {k: (float(v) if isinstance(v, Decimal) else v) for k, v in obj.items()}
                        for obj in rows
                    ]
        
        return data
    
    except Exception as e:
        print(e)