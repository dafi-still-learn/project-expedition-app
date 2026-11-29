"""fix profil tanggal_lahir_user column

Revision ID: 612f95f18253
Revises: 42337ddf0850
Create Date: 2026-11-29 00:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '612f95f18253'
down_revision: Union[str, Sequence[str], None] = '42337ddf0850'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Ensure profil column type matches model (DateTime) without renaming."""
    op.alter_column(
        'profil',
        'tanggal_lahir_user',
        existing_type=sa.DATE(),
        type_=sa.DateTime(),
        existing_nullable=True,
    )


def downgrade() -> None:
    """Revert profil column type to DATE."""
    op.alter_column(
        'profil',
        'tanggal_lahir_user',
        existing_type=sa.DateTime(),
        type_=sa.DATE(),
        existing_nullable=True,
    )
