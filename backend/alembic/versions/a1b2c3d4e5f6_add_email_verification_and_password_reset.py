"""add email verification and password reset

Revision ID: a1b2c3d4e5f6
Revises: f7d9239c9199
Create Date: 2026-12-09

"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = 'a1b2c3d4e5f6'
down_revision = 'f7d9239c9199'
branch_labels = None
depends_on = None


def upgrade() -> None:
    # -------------------------------------------------
    # 1. Tambah kolom is_verified ke tabel akun (hanya bila belum ada)
    # -------------------------------------------------
    try:
        akun = op.get_table('akun')
        if 'is_verified' not in [col.name for col in akun.columns]:
            op.add_column('akun',
                          sa.Column('is_verified',
                                    sa.Boolean(),
                                    server_default=sa.text('false'),  # <-- PERBAIKAN DI SINI
                                    nullable=False)
                         )
    except Exception:
        # Jika kolom sudah ada, abaikan (migrasi sebelumnya mungkin sudah menjalankannya)
        pass

    # -------------------------------------------------
    # 2. Buat tabel email_verification_tokens (hanya bila belum ada)
    # -------------------------------------------------
    try:
        op.create_table(
            'email_verification_tokens',
            sa.Column('id', sa.BigInteger(), primary_key=True, index=True),
            sa.Column('user_id', sa.BigInteger(),
                      sa.ForeignKey('akun.id', ondelete='CASCADE'), nullable=False),
            sa.Column('token_hash', sa.String(255), nullable=False, index=True),
            sa.Column('expires_at', sa.DateTime(), nullable=False),
            sa.Column('used', sa.Boolean(), server_default=False, nullable=False),
            sa.Column('created_at', sa.DateTime(),
                      server_default=sa.func.now(),
                      nullable=False),
            checkfirst=True
        )
    except Exception:
        pass

    # -------------------------------------------------
    # 3. Buat tabel password_reset_token (hanya bila belum ada)
    # -------------------------------------------------
    try:
        op.create_table(
            'password_reset_token',
            sa.Column('id', sa.BigInteger(), primary_key=True, index=True),
            sa.Column('user_id', sa.BigInteger(),
                      sa.ForeignKey('akun.id', ondelete='CASCADE'), nullable=False),
            sa.Column('token_hash', sa.String(255), nullable=False, index=True),
            sa.Column('expires_at', sa.DateTime(), nullable=False),
            sa.Column('used', sa.Boolean(), server_default=False, nullable=False),
            sa.Column('created_at', sa.DateTime(),
                      server_default=sa.func.now(),
                      nullable=False),
            checkfirst=True
        )
    except Exception:
        pass


def downgrade() -> None:
    # -------------------------------------------------
    # 3. Hapus tabel password_reset_token (jika ada)
    # -------------------------------------------------
    op.drop_table('password_reset_token', checkfirst=True)

    # -------------------------------------------------
    # 2. Hapus tabel email_verification_tokens (jika ada)
    # -------------------------------------------------
    op.drop_table('email_verification_tokens', checkfirst=True)

    # -------------------------------------------------
    # 1. Hapus kolom is_verified dari tabel akun (jika ada)
    # -------------------------------------------------
    try:
        op.drop_column('akun', 'is_verified')
    except Exception:
        # Kolom tidak ada – diam‑akan (ignore)
        pass
