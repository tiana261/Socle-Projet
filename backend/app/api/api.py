from fastapi import APIRouter

api_router = APIRouter()

# Hexagonal minimal routers
from app.api.v1.routers import documents as v1_documents

api_router.include_router(v1_documents.router, prefix="/documents", tags=["documents"])
