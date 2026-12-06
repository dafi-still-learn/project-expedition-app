from pydantic import BaseModel
from datetime import datetime

from app.service.ratings_kurir import rating_kurir

waktu_registrasi_kurir = datetime.now()

akumulasi = 5.0
        
data_rating = rating_kurir(akumulasi)

class Kurir(BaseModel):
    nama_kurir: str
    jalur_kurir: str
    daerah_kurir: str
    status_kurir: str
    nomor_hp_kurir: str
    alamat_kurir: str
    rating_kurir: str = data_rating
    waktu_registrasi_kurir: datetime = waktu_registrasi_kurir