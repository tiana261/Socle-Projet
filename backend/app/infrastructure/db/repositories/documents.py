from typing import Any, Dict, Optional, Tuple

from sqlalchemy.orm import Session
from sqlalchemy import select, func, asc, desc

from app.domain.documents.ports import DocumentsRepositoryPort
from app.infrastructure.db.models.document import Document


class SqlAlchemyDocumentsRepository(DocumentsRepositoryPort):
    def search_documents(self, *, db: Any, params: Any) -> Dict[str, Any]:
        assert isinstance(db, Session)
        query = db.query(Document)

        sq = getattr(params, "search_query", None)
        if sq:
            like = f"%{sq}%"
            query = query.filter((Document.title.ilike(like)) | (Document.description.ilike(like)))

        ft = getattr(params, "file_type", None)
        if ft:
            query = query.filter(Document.file_type == ft)

        is_public = getattr(params, "is_public", None)
        if is_public is not None:
            query = query.filter(Document.is_public == is_public)

        is_archived = getattr(params, "is_archived", None)
        if is_archived is not None:
            query = query.filter(Document.is_archived == is_archived)

        ca = getattr(params, "created_after", None)
        if ca is not None:
            query = query.filter(Document.created_at >= ca)

        cb = getattr(params, "created_before", None)
        if cb is not None:
            query = query.filter(Document.created_at <= cb)

        sort_by = getattr(params, "sort_by", "created_at")
        sort_order = getattr(params, "sort_order", "desc")
        sort_field = getattr(Document, sort_by, Document.created_at)
        query = query.order_by(desc(sort_field) if sort_order.lower() == "desc" else asc(sort_field))

        total = query.with_entities(func.count()).scalar() or 0

        skip = int(getattr(params, "skip", 0) or 0)
        limit = int(getattr(params, "limit", 100) or 100)
        items = query.offset(skip).limit(limit).all()

        return {
            "total": total,
            "items": items,
            "limit": limit,
            "skip": skip,
            "has_more": skip + len(items) < total,
        }

    def get_document(self, *, db: Any, document_id: int) -> Optional[Document]:
        assert isinstance(db, Session)
        return db.query(Document).filter(Document.id == document_id).first()

    def create_document(
        self,
        *,
        db: Any,
        owner_id: Optional[int],
        obj_in: Any,
        file_path: str,
        file_type: str,
        file_size: int,
    ) -> Document:
        assert isinstance(db, Session)
        doc = Document(
            title=getattr(obj_in, "title", None),
            description=getattr(obj_in, "description", None),
            is_public=bool(getattr(obj_in, "is_public", False)),
            owner_id=owner_id,
            file_path=file_path,
            file_type=file_type,
            file_size=file_size,
        )
        db.add(doc)
        db.commit()
        db.refresh(doc)
        return doc
