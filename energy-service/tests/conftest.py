
import atexit
import os
import tempfile
from pathlib import Path

# Use a temporary database instead of the real application database.
TEST_DB_DIR = tempfile.TemporaryDirectory(
    prefix="ecocampus-energy-tests-"
)
TEST_DATABASE_URL = (
    f"sqlite:///{Path(TEST_DB_DIR.name) / 'energy_test.db'}"
)
os.environ["DATABASE_URL"] = TEST_DATABASE_URL

from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker

from app.database import Base, engine, get_db
from app.main import app


atexit.register(TEST_DB_DIR.cleanup)

TestingSessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db


import pytest


@pytest.fixture()
def client():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    with TestClient(app) as test_client:
        yield test_client
