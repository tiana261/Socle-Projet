from app.domain.documents.services import DocumentService
from app.domain.documents.ports import DocumentsRepositoryPort


class FakeRepo(DocumentsRepositoryPort):
    def __init__(self, result):
        self.result = result
        self.captured = None

    def search_documents(self, *, db, params):
        self.captured = (db, params)
        return self.result


def test_search_documents_delegates_to_repo():
    expected = {"total": 0, "items": [], "limit": 10, "skip": 0, "has_more": False}
    repo = FakeRepo(expected)
    service = DocumentService(repo)
    out = service.search_documents(db=None, params=object())
    assert out == expected
    assert repo.captured is not None
