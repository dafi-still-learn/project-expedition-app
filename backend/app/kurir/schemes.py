from pydantic import BaseModel, Field
from datetime import datetime

class Kurir(BaseModel):
    nama_kurir: str
    jalur_kurir: str
    daerah_kurir: str
    status_kurir: str
    nomor_hp_kurir: str
    alamat_kurir: str
    rating_kurir: str | None = None
    waktu_registrasi_kurir: datetime = Field(default_factory=datetime.now)