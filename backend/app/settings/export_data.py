from fastapi import APIRouter, Depends, HTTPException,Response
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database.connection import get_db
from app.packet.models import Paket
from app.customers.models import Pelanggan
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
        rows = db.execute(select(DataModel).where(DataModel.id == data)).all()
        df = pd.DataFrame(rows)

        if format.lower() == "csv":
            path = f"{data}_export_{waktu}h_{pd.Timestamp.now():%Y%m%d%H%M%S}.csv"
            df.to_csv(path, index=False)
        elif format.lower() == "xlsx":
            path = f"{data}_export_{waktu}h_{pd.Timestamp.now():%Y%m%d%H%M%S}.xlsx"
            df.to_excel(path, index=False)
        else:
            raise HTTPException(400, "Format tidak didukung")
        
        return path
 