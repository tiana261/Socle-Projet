import secrets
from typing import Any, Dict, List, Optional, Union
from pydantic import AnyHttpUrl, BaseSettings, PostgresDsn, validator


class Settings(BaseSettings):
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = secrets.token_urlsafe(32)
    # 60 minutes * 24 hours * 8 days = 8 days
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 8
    SERVER_NAME: str = "EDMS API"
    SERVER_HOST: AnyHttpUrl = "http://localhost:8000"
    # BACKEND_CORS_ORIGINS is a JSON-formatted list of origins
    # e.g: '["http://localhost", "http://localhost:4200", "http://localhost:3000"]'
    BACKEND_CORS_ORIGINS: List[AnyHttpUrl] = ["http://localhost:3000"]
    # Environment: development, staging, production
    ENV: str = "development"

    @validator("BACKEND_CORS_ORIGINS", pre=True)
    def assemble_cors_origins(cls, v: Union[str, List[str]]) -> Union[List[str], str]:
        if isinstance(v, str) and not v.startswith("["):
            return [i.strip() for i in v.split(",")]
        elif isinstance(v, (list, str)):
            return v
        raise ValueError(v)

    PROJECT_NAME: str = "EDMS"
    
    POSTGRES_SERVER: str = "db"
    POSTGRES_USER: str = "postgres"
    POSTGRES_PASSWORD: Optional[str] = None
    POSTGRES_DB: str = "edms"
    SQLALCHEMY_DATABASE_URI: Optional[PostgresDsn] = None
    DATABASE_URL: Optional[PostgresDsn] = None

    # SharePoint Configuration (read from environment only)
    SHAREPOINT_SITE_URL: Optional[str] = None
    SHAREPOINT_LIBRARY_NAME: Optional[str] = None
    AZURE_TENANT_ID: Optional[str] = None
    AZURE_CLIENT_ID: Optional[str] = None
    AZURE_CLIENT_SECRET: Optional[str] = None
    SHAREPOINT_SITE_ID: Optional[str] = None
    # New: Externalized site name and drive ID
    SHAREPOINT_SITE_NAME: Optional[str] = None
    SHAREPOINT_DRIVE_ID: Optional[str] = None
    
    @classmethod
    def _build_postgres_dsn(cls, v: Optional[str], values: Dict[str, Any]) -> Any:
        """Helper function to build PostgreSQL DSN"""
        if isinstance(v, str):
            return v
        user = values.get("POSTGRES_USER")
        password = values.get("POSTGRES_PASSWORD")
        host = values.get("POSTGRES_SERVER")
        db = values.get("POSTGRES_DB")
        if password:
            return f"postgresql://{user}:{password}@{host}/{db}"
        return f"postgresql://{user}@{host}/{db}"

    @validator("DATABASE_URL", pre=True)
    def assemble_database_url(cls, v: Optional[str], values: Dict[str, Any]) -> Any:
        return cls._build_postgres_dsn(v, values)

    @validator("SQLALCHEMY_DATABASE_URI", pre=True)
    def assemble_db_connection(cls, v: Optional[str], values: Dict[str, Any]) -> Any:
        return cls._build_postgres_dsn(v, values)

    class Config:
        case_sensitive = True
        env_file = ".env"


settings = Settings()
