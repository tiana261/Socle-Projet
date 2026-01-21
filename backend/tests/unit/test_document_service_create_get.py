from app.domain.documents.services import DocumentService
from app.domain.documents.ports import DocumentsRepositoryPort


class FakeRepo(DocumentsRepositoryPort):
    def __init__(self):
        self.calls = []

    def search_documents(self, *, db, params):
        raise NotImplementedError

    def get_document(self, *, db, document_id: int):
        self.calls.append(("get", db, document_id))
        return {"id": document_id}

    def create_document(
        self, *, db, owner_id: int, obj_in, file_path: str, file_type: str, file_size: int
    ):
        self.calls.append(("create", db, owner_id, obj_in, file_path, file_type, file_size))
        return {
            "id": 1,
            "owner_id": owner_id,
            "file_path": file_path,
            "file_type": file_type,
            "file_size": file_size,
            "title": getattr(obj_in, "title", None),
        }


def test_get_document_delegates_to_repo():
    repo = FakeRepo()
    service = DocumentService(repo)
    out = service.get_document(db="db", document_id=42)
    assert out["id"] == 42
    assert repo.calls and repo.calls[0][0] == "get"


def test_create_document_delegates_to_repo():
    class ObjIn:
        title = "Test"
        description = None
        is_public = False
        is_archived = False

    repo = FakeRepo()
    service = DocumentService(repo)
    out = service.create_document(
        db="db",
        owner_id=7,
        obj_in=ObjIn(),
        file_path="/tmp/file",
        file_type="text/plain",
        file_size=10,
    )
    assert out["id"] == 1
    assert out["owner_id"] == 7
    assert repo.calls and repo.calls[0][0] == "create"
