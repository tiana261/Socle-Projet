from typing import Any

from app.domain.documents.ports import DocumentsRepositoryPort


class DocumentService:
    def __init__(self, repo: DocumentsRepositoryPort) -> None:
        self.repo = repo

    def search_documents(self, *, db: Any, params: Any) -> dict:
        """Use-case: search documents with filtering, sorting, pagination."""
        return self.repo.search_documents(db=db, params=params)

    def get_document(self, *, db: Any, document_id: int):
        return self.repo.get_document(db=db, document_id=document_id)

    def create_document(
        self,
        *,
        db: Any,
        owner_id: int,
        obj_in: Any,
        file_path: str,
        file_type: str,
        file_size: int,
    ):
        return self.repo.create_document(
            db=db,
            owner_id=owner_id,
            obj_in=obj_in,
            file_path=file_path,
            file_type=file_type,
            file_size=file_size,
        )
