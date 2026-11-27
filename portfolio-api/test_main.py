"""Automatic checks that the API works. Run with:  pytest"""

from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_home():
    r = client.get("/")
    assert r.status_code == 200


def test_list_projects():
    r = client.get("/projects")
    assert r.status_code == 200
    assert len(r.json()) >= 2


def test_filter_by_tool():
    r = client.get("/projects", params={"tool": "fastapi"})
    assert all("FastAPI" in p["tools"] for p in r.json())


def test_create_read_update_delete():
    # create
    r = client.post("/projects", json={"name": "Test", "description": "A test project", "tools": ["Python"]})
    assert r.status_code == 201
    pid = r.json()["id"]
    # read
    assert client.get(f"/projects/{pid}").json()["name"] == "Test"
    # update
    r = client.put(f"/projects/{pid}", json={"name": "Renamed", "description": "Changed"})
    assert r.json()["name"] == "Renamed"
    # delete
    assert client.delete(f"/projects/{pid}").status_code == 204
    assert client.get(f"/projects/{pid}").status_code == 404


def test_missing_name_is_rejected():
    r = client.post("/projects", json={"description": "no name"})
    assert r.status_code == 422
