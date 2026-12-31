from django.test import SimpleTestCase, TestCase, override_settings
from rest_framework.test import APIClient

from .models import User


class AuthenticationApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            email="clinic-admin@example.test",
            password="safe-test-password",
            role="ADMIN",
        )

    def test_login_returns_tokens_used_by_frontend(self):
        response = self.client.post(
            "/api/login/",
            {"email": self.user.email, "password": "safe-test-password"},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data["success"])
        self.assertTrue(response.data["access"])
        self.assertTrue(response.data["refresh"])
        self.assertEqual(response.data["role"], "ADMIN")
        self.assertEqual(response.data["email"], self.user.email)

    def test_login_rejects_invalid_password(self):
        response = self.client.post(
            "/api/login/",
            {"email": self.user.email, "password": "incorrect"},
            format="json",
        )

        self.assertEqual(response.status_code, 401)

    def test_refresh_returns_new_access_token(self):
        login_response = self.client.post(
            "/api/login/",
            {"email": self.user.email, "password": "safe-test-password"},
            format="json",
        )

        response = self.client.post(
            "/api/auth/refresh/",
            {"refresh": login_response.data["refresh"]},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data["access"])

    def test_profile_requires_login_and_accepts_access_token(self):
        unauthenticated_response = self.client.get("/api/profile/")
        self.assertEqual(unauthenticated_response.status_code, 401)

        login_response = self.client.post(
            "/api/login/",
            {"email": self.user.email, "password": "safe-test-password"},
            format="json",
        )
        self.client.credentials(
            HTTP_AUTHORIZATION=f"Bearer {login_response.data['access']}"
        )

        profile_response = self.client.get("/api/profile/")

        self.assertEqual(profile_response.status_code, 200)
        self.assertEqual(profile_response.data["email"], self.user.email)


class CorsApiTests(SimpleTestCase):
    @override_settings(CORS_ALLOWED_ORIGINS=["https://clinic.example.test"])
    def test_preflight_allows_configured_frontend_origin_and_headers(self):
        client = APIClient()
        response = client.options(
            "/api/login/",
            HTTP_ORIGIN="https://clinic.example.test",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
            HTTP_ACCESS_CONTROL_REQUEST_HEADERS="authorization,content-type",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response["Access-Control-Allow-Origin"],
            "https://clinic.example.test",
        )
        self.assertIn("authorization", response["Access-Control-Allow-Headers"])
        self.assertIn("content-type", response["Access-Control-Allow-Headers"])

        rejected_response = client.options(
            "/api/login/",
            HTTP_ORIGIN="https://untrusted.example.test",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
        )
        self.assertNotIn("Access-Control-Allow-Origin", rejected_response)
