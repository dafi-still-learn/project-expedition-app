from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database.connection import get_db
from app.mitra.service import input_mitra, get_data_all_mitra
from app.mitra.schemes import Mitra
from app.wilayah.models import Wilayah

router_mitra = APIRouter(prefix="/mitra", tags=["mitra"])

@router_mitra.post("/input_mitra")
def input_mitra_baru(data: Mitra, db: Session = Depends(get_db)):
      try:
          wilayah = db.scalars(select(Wilayah).where(Wilayah.kode_wilayah == data.id_wilayah_mitra)).first()
          
          
          rows = input_mitra(db, data.nama_wilayah_mitra, data.alamat_mitra, wilayah.lat_wilayah, wilayah.long_wilayah, data.tanggal_buat_mitra, data.latitude_mitra, data.longitude_mitra, data.jumlah_karyawan_mitra, data.jumlah_kendaraan_mitra, data.status_mitra)
          
          
          return rows
      
      except Exception as e:
          raise HTTPException(status_code=500, detail=(e))
      
@router_mitra.get("/all_data")
def get_all_data_location(db: Session = Depends(get_db)):
    try:
        all_data = get_data_all_mitra(db)
        
        return all_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=(e))
    