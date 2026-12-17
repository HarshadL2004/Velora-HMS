from django.conf import settings
from django.db import models


class Appointment(models.Model):
    STATUS_CHOICES = [
        ("booked", "Booked"),
        ("cancelled", "Cancelled"),
    ]

    patient = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="appointments",
    )
    availability = models.OneToOneField(
        "doctors.Availability",
        on_delete=models.PROTECT,
        related_name="appointment",
    )
    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default="booked",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.patient.username} - {self.availability}"
