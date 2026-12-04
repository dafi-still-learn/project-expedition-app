from app.mitra.models import WilayahMitra
from sqlalchemy.orm import Session
from sqlalchemy import select

def input_mitra(db: Session, nama_wilayah_mitra, tanggal_buat_mitra, latitude_mitra, longitude_mitra, jumlah_karyawan_mitra, jumlah_kendaraan_mitra, status_mitra):
    try:
        WilayahMitra(db, nama_wilayah_mitra=nama_wilayah_mitra, tanggal_buat_mitra=tanggal_buat_mitra, latitude_mitra=latitude_mitra, longitude_mitra=longitude_mitra, jumlah_karyawan_mitra = jumlah_karyawan_mitra, jumlah_kendaraan_mitra=jumlah_kendaraan_mitra, status_mitra=status_mitra)
        
        
        return True
        
    
    except Exception as e:
        print(e)