from fastapi import APIRouter, Depends, HTTPException,Response
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database.connection import get_db
from app.packet.models import Packet
from app.customers.models import Customers
from app.kurir.models import Kurir
from app.pembayaran.models import Pembayaran

import openpyxl as op
import pandas as pd
from io import BytesIO

router_export_data = APIRouter(prefix="/settings/export_data", tags=["Settings - Export Data"])

def _to_dataframe(rows):
    
    return pd.DataFrame([dict(row) for row in rows])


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
        df.to_excel(writer, index=False, sheet_name=filename)
    
    excel_bytes = output.getvalue()
    return Response(
        content=excel_bytes,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f"attachment; filename={filename}.xlsx"}
    )
        
    

@router_export_data.get("/export")
def export_data(data: str, waktu: int, format: str, db: Session = Depends(get_db)):
    try:
        if data == "packet":
            query = select(Packet)
        elif data == "customers":
            query = select(Customers)
        elif data == "kurir":
            query = select(Kurir)
        elif data == "pembayaran":
            query = select(Pembayaran)
        else:
            raise HTTPException(status_code=400, detail="Data tidak valid.")
        
        rows = db.execute(query).scalars().all()
        
        # Lakukan proses export sesuai format yang diminta (misalnya CSV, Excel, dll.)
        # Implementasi export sesuai kebutuhan Anda
        
        df = _to_dataframe(rows)
        
        if format == "csv":
            filename = f"{data}_export_{waktu}h_{pd.Timestamp.now():%Y%m%d%H%M%S}"
            return _download_csv(df, filename)
        elif format == "excel":
            filename = f"{data}_export_{waktu}h_{pd.Timestamp.now():%Y%m%d%H%M%S}"
            return _download_excel(df, filename)
        else:
            raise HTTPException(status_code=400, detail="Format tidak valid.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))