from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database.connection import get_db
from app.kurir.schemes import Kurir

from app.kurir.service import input_kurir, validateUserKurir, get_data_all_kurir

router_kurir = APIRouter(prefix="/kurir", tags=["kurir"])

@router_kurir.post("/input_kurir")
def input_kurir_baru(data: Kurir, db: Session = Depends(get_db)):
    try:
        data_validate_kurir = validateUserKurir(db, data.nama_kurir)
        
        if data_validate_kurir == False:
            rows = input_kurir(db, data.nama_kurir, data.jalur_kurir, data.daerah_kurir, data.status_kurir, data.nomor_hp_kurir, data.rating_kurir, data.alamat_kurir, data.waktu_registrasi_kurir)
        
            return rows
        
        return True

    except HTTPException as e:
        raise HTTPException(status_code=500, detail=(e))
    
@router_kurir.get("/all_data")
def data_all_kurir(db: Session = Depends(get_db)):
    try:
        rows = get_data_all_kurir(db)

        print(rows)
        return rows

    except Exception as e:
        raise HTTPException(status_code=500, detail=(e))
        