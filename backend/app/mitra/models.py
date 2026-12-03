from sqlalchemy import BigInteger, DateTime, String, Numeric, Column
from app.database.connection import Base

class WilayahMitra(Base):
    __tablename__ = "wilayah_mitra"
    
    id = Column(BigInteger, primary_key=True, index=True)
    wilayah_mitra = Column(String, nullable=False)
    tanggal_buat_mitra = Column(DateTime, nullable=False)
    latitude_mitra = Column(Numeric(10, 6), nullable=False)
    longitude_mitra = Column(Numeric(10, 6), nullable=False)
    jumlah_karyawan_mitra = Column(BigInteger, nullable=False)
    jumlah_kendaraan_mitra = Column(BigInteger, nullable=False)
    