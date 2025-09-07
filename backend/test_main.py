from fastapi.testclient import TestClient
from main import app

def test_get_testcases():
    client = TestClient(app)
    response = client.get("/testcases")
    assert response.status_code == 200
    assert response.json() == []

def test_create_testcase():
    client = TestClient(app)
    data = {"title": "Caso 1", "description": "Desc", "attachments": []}
    response = client.post("/testcases", json=data)
    assert response.status_code == 200
    assert response.json()["title"] == "Caso 1"
