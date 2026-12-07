from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database.connection import get_db
from app.packet.models import Paket
from app.customers.models import Pelanggan
from app.kurir.models import Kurir
from app.pembayaran.models import Pembayaran

import pandas as pd
from io import BytesIO
from datetime import datetime, timedelta

router_export_data = APIRouter(prefix="/settings/export_data", tags=["Settings - Export Data"])

def _download_csv(df, filename):
    csv_bytes = df.to_csv(index=False, encoding='utf-8')
    return Response(
        content=csv_bytes,
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename={filename}.csv"}
    )

def _download_excel(df, filename):
    output = BytesIO()
    with pd.ExcelWriter(output, engine='openpyxl') as writer:
        df.to_excel(writer, index=False, sheet_name="Data")
    
    excel_bytes = output.getvalue()
    return Response(
        content=excel_bytes,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f"attachment; filename={filename}.xlsx"}
    )

@router_export_data.get("/export")
def export_data(data: str, waktu: int, format: str = "xlsx", db: Session = Depends(get_db)):
    # 1. Tentukan tabel/model yang dipilih user
    if data == "paket":
        query = select(Paket)
        if waktu > 0:
            filter_hari = datetime.now() - timedelta(days=waktu)
            query = query.where(Paket.tanggal_pengiriman >= filter_hari)
    elif data == "pelanggan":
        query = select(Pelanggan)
    elif data == "kurir":
        query = select(Kurir)
        if waktu > 0:
            filter_hari = datetime.now() - timedelta(days=waktu)
            query = query.where(Kurir.waktu_registrasi_kurir >= filter_hari)
    elif data == "pembayaran":
        query = select(Pembayaran)
        if waktu > 0:
            filter_hari = datetime.now() - timedelta(days=waktu)
            query = query.where(Pembayaran.tanggal_pembayaran >= filter_hari)
    else:
        raise HTTPException(status_code=400, detail=f"Jenis data '{data}' tidak ditemukan")

    # 2. Ambil data dari database
    results = db.scalars(query).all()
    if not results:
        raise HTTPException(status_code=404, detail="Data tidak ditemukan untuk diexport")

    # 3. Konversi objek SQLAlchemy ke list dictionary untuk Pandas
    data_list = []
    for item in results:
        row_dict = {column.name: getattr(item, column.name) for column in item.__table__.columns}
        data_list.append(row_dict)

    df = pd.DataFrame(data_list)
    filename = f"export_{data}_{waktu}hari_{datetime.now():%Y%m%d%H%M%S}"

    # 4. Return file sesuai format (csv / xlsx)
    if format.lower() == "excel":
        return _download_excel(df, filename)
    elif format.lower() == "csv":
        return _download_csv(df, filename)
    else:
        raise HTTPException(status_code=400, detail="Format harus 'csv' atau 'xlsx'")
