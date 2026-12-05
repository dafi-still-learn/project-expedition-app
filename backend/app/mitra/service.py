from app.mitra.models import WilayahMitra
from sqlalchemy.orm import Session
from sqlalchemy import select
from typing import List
from decimal import Decimal

def input_mitra(db: Session, nama_wilayah_mitra, tanggal_buat_mitra, latitude_mitra, longitude_mitra, jumlah_karyawan_mitra, jumlah_kendaraan_mitra, status_mitra):
    try:
        WilayahMitra(db, nama_wilayah_mitra=nama_wilayah_mitra, tanggal_buat_mitra=tanggal_buat_mitra, latitude_mitra=latitude_mitra, longitude_mitra=longitude_mitra, jumlah_karyawan_mitra = jumlah_karyawan_mitra, jumlah_kendaraan_mitra=jumlah_kendaraan_mitra, status_mitra=status_mitra)
        
        
        return True
        
    
    except Exception as e:
        print(e)
        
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