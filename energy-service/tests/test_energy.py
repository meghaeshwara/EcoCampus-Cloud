
def test_health_endpoint(client):
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "Healthy"


def test_create_energy_reading(client):
    response = client.post(
        "/energy/readings",
        json={
            "building": "Engineering Block",
            "room": "Room 101",
            "consumption": 125.5
        }
    )

    assert response.status_code == 200
    data = response.json()
    assert data["id"] > 0
    assert data["building"] == "Engineering Block"
    assert data["room"] == "Room 101"
    assert data["consumption"] == 125.5


def test_get_all_energy_readings(client):
    client.post(
        "/energy/readings",
        json={
            "building": "Library",
            "room": "Room 201",
            "consumption": 80.0
        }
    )

    response = client.get("/energy/readings")

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["building"] == "Library"


def test_get_energy_reading_by_id(client):
    created = client.post(
        "/energy/readings",
        json={
            "building": "Science Block",
            "room": "Lab 1",
            "consumption": 200.0
        }
    )

    reading_id = created.json()["id"]
    response = client.get(f"/energy/readings/{reading_id}")

    assert response.status_code == 200
    assert response.json()["id"] == reading_id


def test_get_nonexistent_energy_reading(client):
    response = client.get("/energy/readings/99999")

    assert response.status_code == 404
    assert response.json()["detail"] == "Energy reading not found"


def test_delete_energy_reading(client):
    created = client.post(
        "/energy/readings",
        json={
            "building": "Admin Block",
            "room": "Room 10",
            "consumption": 50.0
        }
    )

    reading_id = created.json()["id"]
    response = client.delete(f"/energy/readings/{reading_id}")

    assert response.status_code == 200
    assert response.json()["id"] == reading_id

    check = client.get(f"/energy/readings/{reading_id}")
    assert check.status_code == 404


def test_delete_nonexistent_energy_reading(client):
    response = client.delete("/energy/readings/99999")

    assert response.status_code == 404


def test_reject_empty_building(client):
    response = client.post(
        "/energy/readings",
        json={
            "building": "",
            "room": "Room 101",
            "consumption": 100.0
        }
    )

    assert response.status_code == 422


def test_reject_empty_room(client):
    response = client.post(
        "/energy/readings",
        json={
            "building": "Library",
            "room": "",
            "consumption": 100.0
        }
    )

    assert response.status_code == 422


def test_reject_zero_consumption(client):
    response = client.post(
        "/energy/readings",
        json={
            "building": "Library",
            "room": "Room 101",
            "consumption": 0
        }
    )

    assert response.status_code == 422
