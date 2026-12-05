from sqlalchemy import BigInteger, DateTime, String, Numeric, Column, ForeignKey
from sqlalchemy.orm import relationship
from app.database.connection import Base

class WilayahMitra(Base):
    __tablename__ = "wilayah_mitra"
    
    id = Column(BigInteger, primary_key=True, index=True)
    nama_wilayah_mitra = Column(String, nullable=False)
    alamat_mitra = Column(String, nullable=False)
    tanggal_buat_mitra = Column(DateTime, nullable=False)
    latitude_mitra = Column(Numeric(10, 6), nullable=False)
    longitude_mitra = Column(Numeric(10, 6), nullable=False)
    jumlah_karyawan_mitra = Column(BigInteger, nullable=False)
    status_mitra = Column(String, nullable=False)
    
    operasional_kendaraan_mitra = relationship("OperasionalKendaraanMitra", back_populates="wilayah_mitra")

class OperasionalKendaraanMitra(Base):
    __tablename__ = "operasional_kendaraan_mitra"
    
    id = Column(BigInteger, primary_key=True, index=True)
    id_wilayah_mitra = Column(BigInteger, ForeignKey("wilayah_mitra.id"), nullable=False)
    tanggal_operasional = Column(DateTime, nullable=False)
    jumlah_kendaraan_operasional = Column(BigInteger, nullable=False)
    status_operasional = Column(String, nullable=False)
    motor_operasional = Column(String, nullable=False)
    mobil_operasional = Column(String, nullable=False)
    truck_operasional = Column(String, nullable=False)
    pesawat_operasional = Column(String, nullable=False)
    kapal_operasional = Column(String, nullable=False)
    
    wilayah_mitra = relationship("WilayahMitra", back_populates="operasional_kendaraan_mitra")