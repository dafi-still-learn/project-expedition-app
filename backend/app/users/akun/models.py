from sqlalchemy import Column, BigInteger, String, Boolean
from sqlalchemy.orm import relationship
from app.database.connection import Base
from ..password_reset.models import PasswordResetToken
from ..verification_email.models import EmailVerificationToken

class Akun(Base):
    __tablename__ = "akun"
    id = Column(BigInteger, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=False)
    username = Column(String(255), unique=True, nullable=False)
    password = Column(String(255), nullable=False)
    role = Column(String(50), nullable=False)
    is_verified = Column(Boolean, default=False, nullable=False)
    
    profil = relationship("Profil", back_populates="akun")
    password_resets = relationship("PasswordResetToken", back_populates="akun", cascade="all, delete-orphan")
    email_verifications = relationship("EmailVerificationToken", back_populates="akun", cascade="all, delete-orphan")