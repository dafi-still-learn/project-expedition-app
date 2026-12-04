from app.database.connection import Base
from sqlalchemy import Column, String, BigInteger, DateTime
from sqlalchemy.orm import relationship

class Kurir(Base):
    __tablename__ = "kurir"
    
    id = Column(BigInteger, primary_key=True, index=True)
    nama_kurir = Column(String, nullable=False)
    jalur_kurir = Column(String, nullable=False)
    daerah_kurir = Column(String, nullable=False)
    status_kurir = Column(String, nullable=False)
    nomor_hp_kurir = Column(String, nullable=False)
    rating_kurir = Column(String, nullable=False)
    alamat_kurir = Column(String, nullable=False)
    waktu_registrasi_kurir = Column(DateTime, nullable=False)

    