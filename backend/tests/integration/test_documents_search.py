from fastapi.testclient import TestClient
from app.main import app
from app.api import deps
from app.api.endpoints import documents as documents_endpoint


def override_get_db():
    yield None


class _FakeService:
    def __init__(self, repo):
        pass

    def search_documents(self, *, db, params):
        return {
            "total": 0,
            "items": [],
            "limit": params.limit,
            "skip": params.skip,
            "has_more": False,
        }


def test_search_documents_route_responds(monkeypatch):
    # Override dependencies and service for a DB-less integration test
    app.dependency_overrides[deps.get_db] = override_get_db
    monkeypatch.setattr(documents_endpoint, "DocumentService", lambda repo: _FakeService(repo))

    client = TestClient(app)
    r = client.get("/api/v1/documents/search/?limit=10&skip=0")
    assert r.status_code == 200
    data = r.json()
    assert set(data.keys()) == {"total", "items", "limit", "skip", "has_more"}
    assert data["items"] == []
    assert data["limit"] == 10
    assert data["skip"] == 0
