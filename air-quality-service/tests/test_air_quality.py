
def test_health_endpoint(client):
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "Healthy"


def test_create_air_quality_reading(client):
    response = client.post(
        "/air-quality/readings",
        json={
            "location": "Library",
            "pm25": 12.5,
            "pm10": 25.0,
            "co2": 420.0,
            "temperature": 26.5,
            "humidity": 55.0
        }
    )

    assert response.status_code == 200
    data = response.json()
    assert data["id"] > 0
    assert data["location"] == "Library"
    assert data["pm25"] == 12.5
    assert data["humidity"] == 55.0


def test_get_all_air_quality_readings(client):
    client.post(
        "/air-quality/readings",
        json={
            "location": "Computer Lab",
            "pm25": 10,
            "pm10": 20,
            "co2": 400,
            "temperature": 25,
            "humidity": 50
        }
    )

    response = client.get("/air-quality/readings")

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["location"] == "Computer Lab"


def test_get_air_quality_reading_by_id(client):
    created = client.post(
        "/air-quality/readings",
        json={
            "location": "Classroom 1",
            "pm25": 8,
            "pm10": 18,
            "co2": 390,
            "temperature": 24,
            "humidity": 45
        }
    )

    reading_id = created.json()["id"]
    response = client.get(f"/air-quality/readings/{reading_id}")

    assert response.status_code == 200
    assert response.json()["id"] == reading_id


def test_get_nonexistent_air_quality_reading(client):
    response = client.get("/air-quality/readings/99999")

    assert response.status_code == 404
    assert response.json()["detail"] == "Air quality reading not found"


def test_delete_air_quality_reading(client):
    created = client.post(
        "/air-quality/readings",
        json={
            "location": "Laboratory",
            "pm25": 5,
            "pm10": 15,
            "co2": 380,
            "temperature": 23,
            "humidity": 40
        }
    )

    reading_id = created.json()["id"]
    response = client.delete(f"/air-quality/readings/{reading_id}")

    assert response.status_code == 200
    assert response.json()["id"] == reading_id

    check = client.get(f"/air-quality/readings/{reading_id}")
    assert check.status_code == 404


def test_delete_nonexistent_air_quality_reading(client):
    response = client.delete("/air-quality/readings/99999")

    assert response.status_code == 404


def test_reject_empty_location(client):
    response = client.post(
        "/air-quality/readings",
        json={
            "location": "",
            "pm25": 10,
            "pm10": 20,
            "co2": 400,
            "temperature": 25,
            "humidity": 50
        }
    )

    assert response.status_code == 422


def test_reject_negative_pm25(client):
    response = client.post(
        "/air-quality/readings",
        json={
            "location": "Library",
            "pm25": -1,
            "pm10": 20,
            "co2": 400,
            "temperature": 25,
            "humidity": 50
        }
    )

    assert response.status_code == 422


def test_reject_humidity_above_100(client):
    response = client.post(
        "/air-quality/readings",
        json={
            "location": "Library",
            "pm25": 10,
            "pm10": 20,
            "co2": 400,
            "temperature": 25,
            "humidity": 101
        }
    )

    assert response.status_code == 422
