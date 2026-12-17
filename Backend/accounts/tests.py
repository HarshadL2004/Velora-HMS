from django.contrib.auth.models import User
from rest_framework.test import APIClient, APITestCase


class LoginSessionTests(APITestCase):
    def test_doctor_login_starts_session_and_reports_profile_status(self):
        doctor = User.objects.create_user(
            username="doctor",
            password="secure-password",
            is_staff=True,
        )
        client = APIClient(enforce_csrf_checks=True)

        response = client.post(
            "/api/accounts/login/",
            {"username": doctor.username, "password": "secure-password"},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["role"], "doctor")
        self.assertFalse(response.data["has_doctor_profile"])
        self.assertIn("sessionid", response.cookies)
        self.assertIn("csrftoken", response.cookies)

        status_response = client.get("/api/doctors/profile-status/")
        self.assertEqual(status_response.status_code, 200)
        self.assertEqual(
            status_response.data,
            {"is_doctor": True, "has_doctor_profile": False},
        )
