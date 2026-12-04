from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.mitra.service import input_mitra
from app.mitra.schemes import Mitra

router_mitra = APIRouter(prefix="/mitra", tags=["mitra"])

@router_mitra.post("/input_mitra")
def input_mitra_baru(data: Mitra, db: Session = Depends(get_db)):
      try:
          rows = input_mitra(db, data.nama_wilayah_mitra, data.tanggal_buat_mitra, data.latitude_mitra, data.longitude_mitra, data.jumlah_karyawan_mitra, data.jumlah_kendaraan_mitra, data.status_mitra)
          
          
          return rows
      
      except Exception as e:
          raise HTTPException(status_code=500, detail=(e))