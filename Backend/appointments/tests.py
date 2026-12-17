from datetime import datetime, timezone as datetime_timezone
from unittest.mock import patch

from django.contrib.auth.models import User
from rest_framework.test import APITestCase

from doctors.models import Availability, Doctor

from .models import Appointment


class AppointmentBookingTests(APITestCase):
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
        self.other_patient = User.objects.create_user(
            username="other-patient",
            password="secure-password",
        )
        self.doctor = Doctor.objects.create(
            user=self.doctor_user,
            first_name="Ari",
            last_name="Shah",
            specialization="cardiologist",
            phone_number="5551234567",
            address="Clinic",
            fees="50.00",
        )
        self.availability = Availability.objects.create(
            doctor=self.doctor,
            date="2030-01-15",
            start_time="09:00",
            end_time="09:30",
        )

    def test_doctor_slots_endpoint_returns_available_slots(self):
        response = self.client.get(
            f"/api/doctors/doctor/{self.doctor.id}/slots/"
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["id"], self.availability.id)
        self.assertEqual(response.data[0]["start_time"], "09:00:00")

    def test_doctor_slots_endpoint_hides_slots_that_have_already_started(self):
        same_day_future_slot = Availability.objects.create(
            doctor=self.doctor,
            date="2030-01-15",
            start_time="12:30",
            end_time="13:00",
        )
        current_time = datetime(
            2030,
            1,
            15,
            12,
            0,
            tzinfo=datetime_timezone.utc,
        )

        with patch("doctors.views.timezone.localtime", return_value=current_time):
            response = self.client.get(
                f"/api/doctors/doctor/{self.doctor.id}/slots/"
            )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            [slot["id"] for slot in response.data],
            [same_day_future_slot.id],
        )

    def test_patient_can_book_slot_once_and_see_appointment(self):
        self.client.force_authenticate(self.patient_user)
        response = self.client.post(
            "/api/appointments/",
            {"availability_id": self.availability.id},
            format="json",
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data["doctor_name"], "Dr. Ari Shah")
        self.assertEqual(Appointment.objects.count(), 1)
        self.availability.refresh_from_db()
        self.assertFalse(self.availability.is_available)

        appointment_response = self.client.get("/api/appointments/")
        self.assertEqual(appointment_response.status_code, 200)
        self.assertEqual(len(appointment_response.data), 1)

        self.client.force_authenticate(self.doctor_user)
        doctor_appointments = self.client.get("/api/appointments/")
        self.assertEqual(doctor_appointments.status_code, 200)
        self.assertEqual(doctor_appointments.data[0]["patient_name"], "patient")

        self.client.force_authenticate(self.other_patient)
        duplicate_response = self.client.post(
            "/api/appointments/",
            {"availability_id": self.availability.id},
            format="json",
        )
        self.assertEqual(duplicate_response.status_code, 409)
        self.assertEqual(Appointment.objects.count(), 1)

    def test_doctor_cannot_book_patient_appointments(self):
        self.client.force_authenticate(self.doctor_user)

        response = self.client.post(
            "/api/appointments/",
            {"availability_id": self.availability.id},
            format="json",
        )

        self.assertEqual(response.status_code, 403)
