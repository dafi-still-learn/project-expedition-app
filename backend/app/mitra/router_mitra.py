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
        
        lat = data.latitude_mitra if data.latitude_mitra is not None else (float(wilayah.lat_wilayah) if wilayah and wilayah.lat_wilayah is not None else 0.0)
        lng = data.longitude_mitra if data.longitude_mitra is not None else (float(wilayah.long_wilayah) if wilayah and wilayah.long_wilayah is not None else 0.0)
        
        rows = input_mitra(
            db=db,
            nama_wilayah_mitra=data.nama_wilayah_mitra,
            alamat_mitra=data.alamat_mitra,
            tanggal_buat_mitra=data.tanggal_buat_mitra,
            latitude_mitra=lat,
            longitude_mitra=lng,
            jumlah_karyawan_mitra=data.jumlah_karyawan_mitra,
            status_mitra=data.status_mitra
        )
        
        return {"success": True, "data": rows}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
      
@router_mitra.get("/all_data")
def get_all_data_location(db: Session = Depends(get_db)):
    try:
        all_data = get_data_all_mitra(db)
        
        return all_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=(e))
    