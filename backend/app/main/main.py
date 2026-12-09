from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from fastapi import FastAPI
import os

from app.database.base import *
from app.database.connection import Base, engine

from app.auth.router_auth import router_auth
from app.users.verification_email.router import router_verification_email
from app.users.password_reset.router import router_password_reset
from app.packet.router_packet import router_packet
from app.users.router_profil import router_profil
from app.customers.router_customers import router_customers
from app.wilayah.router import router_wilayah
from app.report.router_report import router_report
from app.mitra.router_mitra import router_mitra

from app.filter.delivery.router_delivery import router_delivery
from app.filter.pelanggan.pelanggan_router import router_pelanggan
from app.filter.pembayaran.router_pembayaran import router_pembayaran
from app.kurir.router_kurir import router_kurir
from app.filter.kurir.router_kurir import router_kurir as router_filter_kurir

from app.settings.export_data import router_export_data
from app.settings.privacy_security import router_privacy_security

Base.metadata.create_all(bind=engine)

@asynccontextmanager
async def lifespan(app:lifespan):
    print("server sedang dimulai")
    
    yield
    
    print("server sedang dihentikan")
    
app = FastAPI(lifespan=lifespan)

app.include_router(router_auth)
app.include_router(router_verification_email)
app.include_router(router_password_reset)
app.include_router(router_packet)
app.include_router(router_profil)
app.include_router(router_customers)
app.include_router(router_wilayah)
app.include_router(router_report)
app.include_router(router_delivery)
app.include_router(router_pelanggan)
app.include_router(router_pembayaran)
app.include_router(router_kurir)
app.include_router(router_filter_kurir)
app.include_router(router_export_data)
app.include_router(router_privacy_security)
app.include_router(router_mitra)

frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
vercel_domain = os.getenv("VERCEL_DOMAIN", "")

allow_origins = [
    "http://localhost:5173",
    frontend_url,
]

if vercel_domain:
    allow_origins.append(f"https://{vercel_domain}")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)
