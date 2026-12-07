from fastapi import APIRouter, Depends, HTTPException
from app.database.connection import get_db
from sqlalchemy.orm import Session
from sqlalchemy import select

from app.packet.models import Paket
from app.customers.models import Pelanggan
from app.pembayaran.models import Pembayaran

from datetime import datetime, timedelta

router_report = APIRouter(prefix="/laporan")


@router_report.get("/filter")
def get_data_filter_report(topic: str, waktu: int, db: Session = Depends(get_db)):
    filter_hari = datetime.now() - timedelta(days=waktu)
    try:
        if topic == "paket":
            rows_data = (
                db.execute(
                    select(Paket.tanggal_pengiriman, Paket.jumlah_paket)
                    .where(Paket.tanggal_pengiriman >= filter_hari)
                    .order_by(Paket.tanggal_pengiriman.desc())
                )
                .all()
            )

            return {
                "jumlah": [r.jumlah_paket or 0 for r in rows_data],
                "waktu": [r.tanggal_pengiriman for r in rows_data],
            }

        elif topic == "pelanggan":
            rows_data = (
                db.execute(
                    select(Pelanggan.id, Pelanggan.jumlah_paket, Paket.tanggal_pengiriman)
                    .join(Paket, Pelanggan.id_paket == Paket.id, isouter=True)
                    .where(Paket.tanggal_pengiriman >= filter_hari)
                    .order_by(Paket.tanggal_pengiriman.desc())
                )
                .all()
            )

            return {
                "jumlah": [r.jumlah_paket or 1 for r in rows_data],
                "waktu": [r.tanggal_pengiriman for r in rows_data],
            }

        elif topic == "omset":
            rows_data = (
                db.execute(
                    select(Pembayaran.tanggal_pembayaran, Pembayaran.nominal_pembayaran)
                    .where(Pembayaran.tanggal_pembayaran >= filter_hari)
                    .order_by(Pembayaran.tanggal_pembayaran.desc())
                )
                .all()
            )

            # Bersihkan format nominal jika ada (misal string "Rp..." jadi float/number)
            jumlah_omset = []
            import re
            for r in rows_data:
                raw = str(r.nominal_pembayaran or "0")
                # Clean format: "Rp10.240.750,00" -> 10240750
                cleaned = re.sub(r'[^\d,]', '', raw).replace(',', '.')
                try:
                    jumlah_omset.append(float(cleaned))
                except ValueError:
                    jumlah_omset.append(0.0)

            return {
                "jumlah": jumlah_omset,
                "waktu": [r.tanggal_pembayaran for r in rows_data],
            }

        elif topic == "unit_operasional":
            # Contoh data fallback/kosong yang aman untuk unit operasional
            return {
                "jumlah": [],
                "waktu": [],
            }

        else:
            raise HTTPException(status_code=400, detail="Topik tidak dikenal")

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
