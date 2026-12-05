from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional

class Mitra(BaseModel):
    nama_wilayah_mitra: str
    alamat_mitra: str
    jumlah_karyawan_mitra: int
    status_mitra: str
    id_wilayah_mitra: str
    tanggal_buat_mitra: datetime = Field(default_factory=datetime.now)
    latitude_mitra: Optional[float] = None
    longitude_mitra: Optional[float] = None
    jumlah_kendaraan_mitra: Optional[int] = 0