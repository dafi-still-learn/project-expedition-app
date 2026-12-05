from pydantic import BaseModel
from datetime import datetime

waktu_registrasi_mitra = datetime.now()
status_mitra = "daerah"

class Mitra(BaseModel):
    nama_wilayah_mitra: str
    alamat_mitra: str
    # bagian ini dibuat di balik layar
    tanggal_buat_mitra: datetime = waktu_registrasi_mitra
    latitude_mitra: float
    longitude_mitra: float
    jumlah_karyawan_mitra: int
    jumlah_kendaraan_mitra: int
    status_mitra: str = status_mitra
    
    id_wilayah_mitra = str