
# -------------------------------
# FACILITY BOOKING TESTS
# -------------------------------

def test_create_booking(client):
    response = client.post(
        "/facility/bookings",
        json={
            "facility": "Conference Room",
            "booked_by": "Admin",
            "booking_date": "2026-12-28",
            "start_time": "10:00",
            "end_time": "12:00"
        }
    )

    assert response.status_code == 200
    data = response.json()
    assert data["id"] > 0
    assert data["facility"] == "Conference Room"
    assert data["status"] == "Pending"


def test_get_all_bookings(client):
    client.post(
        "/facility/bookings",
        json={
            "facility": "Computer Lab",
            "booked_by": "Faculty",
            "booking_date": "2026-12-28",
            "start_time": "09:00",
            "end_time": "11:00"
        }
    )

    response = client.get("/facility/bookings")

    assert response.status_code == 200
    assert len(response.json()) == 1


def test_get_booking_by_id(client):
    created = client.post(
        "/facility/bookings",
        json={
            "facility": "Auditorium",
            "booked_by": "Student",
            "booking_date": "2026-12-29",
            "start_time": "14:00",
            "end_time": "16:00"
        }
    )

    booking_id = created.json()["id"]
    response = client.get(f"/facility/bookings/{booking_id}")

    assert response.status_code == 200
    assert response.json()["id"] == booking_id


def test_update_booking_status(client):
    created = client.post(
        "/facility/bookings",
        json={
            "facility": "Seminar Hall",
            "booked_by": "Admin",
            "booking_date": "2026-12-29",
            "start_time": "10:00",
            "end_time": "11:00"
        }
    )

    booking_id = created.json()["id"]
    response = client.patch(
        f"/facility/bookings/{booking_id}/status",
        params={"status": "Approved"}
    )

    assert response.status_code == 200
    assert response.json()["status"] == "Approved"


def test_reject_invalid_booking_status(client):
    created = client.post(
        "/facility/bookings",
        json={
            "facility": "Library Hall",
            "booked_by": "Faculty",
            "booking_date": "2026-12-29",
            "start_time": "10:00",
            "end_time": "11:00"
        }
    )

    booking_id = created.json()["id"]
    response = client.patch(
        f"/facility/bookings/{booking_id}/status",
        params={"status": "Cancelled"}
    )

    assert response.status_code == 400


def test_get_nonexistent_booking(client):
    response = client.get("/facility/bookings/99999")

    assert response.status_code == 404


def test_delete_booking(client):
    created = client.post(
        "/facility/bookings",
        json={
            "facility": "Meeting Room",
            "booked_by": "Admin",
            "booking_date": "2026-12-30",
            "start_time": "13:00",
            "end_time": "14:00"
        }
    )

    booking_id = created.json()["id"]
    response = client.delete(f"/facility/bookings/{booking_id}")

    assert response.status_code == 200
    assert client.get(
        f"/facility/bookings/{booking_id}"
    ).status_code == 404


# -------------------------------
# SUPPORT TICKET TESTS
# -------------------------------

def test_create_ticket(client):
    response = client.post(
        "/facility/tickets",
        json={
            "title": "Air Conditioner Issue",
            "description": "The AC is not cooling.",
            "priority": "High"
        }
    )

    assert response.status_code == 200
    data = response.json()
    assert data["id"] > 0
    assert data["title"] == "Air Conditioner Issue"
    assert data["priority"] == "High"
    assert data["status"] == "Open"


def test_get_all_tickets(client):
    client.post(
        "/facility/tickets",
        json={
            "title": "Projector Issue",
            "description": "Projector is not working."
        }
    )

    response = client.get("/facility/tickets")

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["priority"] == "Medium"


def test_update_ticket_status(client):
    created = client.post(
        "/facility/tickets",
        json={
            "title": "Network Issue",
            "description": "Wi-Fi connection is unstable."
        }
    )

    ticket_id = created.json()["id"]
    response = client.patch(
        f"/facility/tickets/{ticket_id}/status",
        params={"status": "Resolved"}
    )

    assert response.status_code == 200
    assert response.json()["status"] == "Resolved"


def test_reject_invalid_ticket_status(client):
    created = client.post(
        "/facility/tickets",
        json={
            "title": "Lighting Issue",
            "description": "Lights are not working."
        }
    )

    ticket_id = created.json()["id"]
    response = client.patch(
        f"/facility/tickets/{ticket_id}/status",
        params={"status": "Closed"}
    )

    assert response.status_code == 400


def test_get_nonexistent_ticket(client):
    response = client.get("/facility/tickets/99999")

    assert response.status_code == 404


def test_delete_ticket(client):
    created = client.post(
        "/facility/tickets",
        json={
            "title": "Water Leakage",
            "description": "Water is leaking in the corridor."
        }
    )

    ticket_id = created.json()["id"]
    response = client.delete(f"/facility/tickets/{ticket_id}")

    assert response.status_code == 200
    assert client.get(
        f"/facility/tickets/{ticket_id}"
    ).status_code == 404


def test_reject_empty_ticket_title(client):
    response = client.post(
        "/facility/tickets",
        json={
            "title": "",
            "description": "Description for testing."
        }
    )

    assert response.status_code == 422
