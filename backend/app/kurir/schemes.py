from pydantic import BaseModel
from datetime import datetime

waktu_registrasi_kurir = datetime.now()

class Kurir(BaseModel):
    nama_kurir = str
    jalur_kurir = str
    daerah_kurir = str
    status_kurir = str
    nomor_hp_kurir = str
    rating_kurir = str
    alamat_kurir = str
    waktu_registrasi_kurir = datetime = waktu_registrasi_kurir