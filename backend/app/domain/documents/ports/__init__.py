from typing import Any


class DocumentsRepositoryPort:
    def search_documents(self, *, db: Any, params: Any) -> dict:
        raise NotImplementedError

    def get_document(self, *, db: Any, document_id: int):
        raise NotImplementedError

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
        raise NotImplementedError
