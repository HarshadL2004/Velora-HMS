from django.contrib.auth.models import User
from rest_framework.test import APIClient, APITestCase

from .models import Availability, Doctor


class DoctorProfileAndAvailabilityTests(APITestCase):
    def setUp(self):
        self.doctor_user = User.objects.create_user(
            username="doctor",
            password="secure-password",
            is_staff=True,
        )
        self.patient_user = User.objects.create_user(
            username="patient",
            password="secure-password",
        )

    def test_doctor_can_create_profile_and_manage_availability(self):
        self.client.force_authenticate(self.doctor_user)

        profile_response = self.client.post(
            "/api/doctors/doctor/profile/",
            {
                "first_name": "Ari",
                "last_name": "Shah",
                "specialization": "cardiologist",
                "phone_number": "5551234567",
                "address": "Clinic",
                "fees": "50.00",
            },
            format="json",
        )
        self.assertEqual(profile_response.status_code, 201)
        self.assertEqual(profile_response.data["username"], "doctor")

        availability_response = self.client.post(
            "/api/doctors/doctor/availability/",
            {
                "date": "2026-12-20",
                "start_time": "09:00",
                "end_time": "09:30",
                "is_available": True,
            },
            format="json",
        )
        self.assertEqual(availability_response.status_code, 201)

        list_response = self.client.get("/api/doctors/doctor/availability/")
        self.assertEqual(list_response.status_code, 200)
        self.assertEqual(len(list_response.data), 1)

        delete_response = self.client.delete(
            f"/api/doctors/doctor/availability/{availability_response.data['id']}/"
        )
        self.assertEqual(delete_response.status_code, 204)
        self.assertFalse(Availability.objects.exists())

    def test_patient_cannot_create_doctor_profile_or_availability(self):
        self.client.force_authenticate(self.patient_user)

        profile_response = self.client.post(
            "/api/doctors/doctor/profile/",
            {},
            format="json",
        )
        availability_response = self.client.post(
            "/api/doctors/doctor/availability/",
            {},
            format="json",
        )

        self.assertEqual(profile_response.status_code, 403)
        self.assertEqual(availability_response.status_code, 403)

    def test_profile_status_distinguishes_doctor_without_profile_from_patient(self):
        self.client.force_authenticate(self.doctor_user)
        doctor_response = self.client.get("/api/doctors/profile-status/")
        self.assertEqual(
            doctor_response.data,
            {"is_doctor": True, "has_doctor_profile": False},
        )

        self.client.force_authenticate(self.patient_user)
        patient_response = self.client.get("/api/doctors/profile-status/")
        self.assertEqual(
            patient_response.data,
            {"is_doctor": False, "has_doctor_profile": False},
        )
