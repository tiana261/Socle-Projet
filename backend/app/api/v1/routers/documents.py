from typing import Any, List, Optional, Generic, TypeVar

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, Query
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.infrastructure.db.session import get_db
from app.domain.documents.services import DocumentService
from app.infrastructure.db.repositories.documents import SqlAlchemyDocumentsRepository
from app.infrastructure.storage.local_storage import LocalFileStorageAdapter

router = APIRouter()


class DocumentDTO(BaseModel):
    id: int
    title: str
    description: Optional[str]
    file_path: str
    file_type: str
    file_size: int
    is_public: bool = False
    is_archived: bool = False

    class Config:
        orm_mode = True


T = TypeVar("T")


class PaginatedResponse(BaseModel, Generic[T]):
    total: int
    items: List[T]
    limit: int
    skip: int
    has_more: bool


@router.get("/", response_model=PaginatedResponse[DocumentDTO])
def search_documents(
    *,
    db: Session = Depends(get_db),
    search_query: Optional[str] = None,
    file_type: Optional[str] = None,
    is_public: Optional[bool] = None,
    is_archived: Optional[bool] = None,
    created_after: Optional[str] = None,
    created_before: Optional[str] = None,
    sort_by: str = Query("created_at"),
    sort_order: str = Query("desc"),
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
) -> Any:
    repo = SqlAlchemyDocumentsRepository()
    service = DocumentService(repo)

    class Params:
        pass

    params = Params()
    params.search_query = search_query
    params.file_type = file_type
    params.is_public = is_public
    params.is_archived = is_archived
    params.created_after = created_after
    params.created_before = created_before
    params.sort_by = sort_by
    params.sort_order = sort_order
    params.skip = skip
    params.limit = limit

    result = service.search_documents(db=db, params=params)
    return result


@router.get("/{document_id}", response_model=DocumentDTO)
def get_document(
    *,
    db: Session = Depends(get_db),
    document_id: int,
) -> Any:
    repo = SqlAlchemyDocumentsRepository()
    service = DocumentService(repo)
    document = service.get_document(db=db, document_id=document_id)
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    return document


@router.post("/", response_model=DocumentDTO)
async def create_document(
    *,
    db: Session = Depends(get_db),
    title: str = Form(...),
    description: Optional[str] = Form(None),
    is_public: bool = Form(False),
    file: UploadFile = File(...),
) -> Any:
    storage = LocalFileStorageAdapter()
    file_bytes = await file.read()
    meta = storage.save_file(
        file_bytes=file_bytes,
        filename=file.filename,
        content_type=file.content_type or "application/octet-stream",
    )

    class In:
        pass

    obj_in = In()
    obj_in.title = title
    obj_in.description = description
    obj_in.is_public = is_public

    repo = SqlAlchemyDocumentsRepository()
    service = DocumentService(repo)
    document = service.create_document(
        db=db,
        owner_id=None,
        obj_in=obj_in,
        file_path=meta["file_path"],
        file_type=meta["content_type"],
        file_size=meta["file_size"],
    )
    return document
