# Re-export database session primitives from the current source of truth
# This allows gradually migrating imports to app.infrastructure.db.session
# without duplicating configuration.
from app.db.session import (
    SQLALCHEMY_DATABASE_URL,
    engine,
    SessionLocal,
    Base,
    get_db,
)

__all__ = [
    "SQLALCHEMY_DATABASE_URL",
    "engine",
    "SessionLocal",
    "Base",
    "get_db",
]
