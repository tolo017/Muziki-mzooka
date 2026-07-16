def test_read_root(client):
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["message"] == "Welcome to Muziki-mzooka API"

def test_signup_fan(client):
    response = client.post(
        "/api/v1/auth/signup",
        json={
            "email": "fan@muziki.com",
            "password": "securepassword",
            "role": "fan",
            "fan_profile": {
                "display_name": "RockFan99"
            }
        }
    )
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "fan@muziki.com"
    assert data["role"] == "fan"
    assert data["fan_profile"]["display_name"] == "RockFan99"

def test_signup_band(client):
    response = client.post(
        "/api/v1/auth/signup",
        json={
            "email": "band@muziki.com",
            "password": "securepassword",
            "role": "band",
            "band_profile": {
                "name": "The Headliners",
                "bio": "Amazing indie rock band",
                "genre": "Rock",
                "booking_rate": 200.0
            }
        }
    )
    assert response.status_code == 201
    data = response.json()
    assert data["role"] == "band"
    assert data["band_profile"]["name"] == "The Headliners"
    assert data["band_profile"]["booking_rate"] == 200.0

def test_login_and_me(client):
    # First sign up
    client.post(
        "/api/v1/auth/signup",
        json={
            "email": "testuser@muziki.com",
            "password": "securepassword",
            "role": "fan",
            "fan_profile": {
                "display_name": "Test Fan"
            }
        }
    )

    # Then login using standard OAuth2 Form
    response = client.post(
        "/api/v1/auth/login",
        data={
            "username": "testuser@muziki.com",
            "password": "securepassword"
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    token = data["access_token"]

    # Now verify the /me endpoint
    headers = {"Authorization": f"Bearer {token}"}
    me_response = client.get("/api/v1/auth/me", headers=headers)
    assert me_response.status_code == 200
    me_data = me_response.json()
    assert me_data["email"] == "testuser@muziki.com"
