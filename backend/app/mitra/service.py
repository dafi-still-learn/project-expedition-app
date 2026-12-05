from app.mitra.models import WilayahMitra
from sqlalchemy.orm import Session
from sqlalchemy import select
from typing import List
from decimal import Decimal

def input_mitra(db: Session, nama_wilayah_mitra, alamat_mitra, tanggal_buat_mitra, latitude_mitra, longitude_mitra, jumlah_karyawan_mitra, status_mitra):
    try:
        new_mitra = WilayahMitra(
            nama_wilayah_mitra=nama_wilayah_mitra,
            alamat_mitra=alamat_mitra,
            tanggal_buat_mitra=tanggal_buat_mitra,
            latitude_mitra=latitude_mitra,
            longitude_mitra=longitude_mitra,
            jumlah_karyawan_mitra=jumlah_karyawan_mitra,
            status_mitra=status_mitra
        )
        db.add(new_mitra)
        db.commit()
        db.refresh(new_mitra)
        return new_mitra
    except Exception as e:
        db.rollback()
        print("Error input_mitra:", e)
        raise e
        
def get_data_all_mitra(db: Session) -> List[dict]:
    try:
        rows = db.execute(select(WilayahMitra.id, WilayahMitra.nama_wilayah_mitra, WilayahMitra.alamat_mitra, WilayahMitra.tanggal_buat_mitra, WilayahMitra.latitude_mitra, WilayahMitra.longitude_mitra, WilayahMitra.jumlah_karyawan_mitra, WilayahMitra.status_mitra)).mappings().all()
    
        data = [
                {k: (float(v) if isinstance(v, Decimal) else v) for k, v in obj.items()}
                for obj in rows
            ]
    
        return data
    except Exception as e:
        print("terjadi error pada saat pengambilan data location", e)
        return[]