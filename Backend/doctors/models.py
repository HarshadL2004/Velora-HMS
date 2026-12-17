from django.db import models
from django.contrib.auth.models import User
from accounts.serializers import RegisterSerializer

# Create your models here.

class Doctor(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='doctor_profile')
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    SPECIALIZATION_CHOICES = [
        ("cardiologist", "Cardiologist"),
        ("dermatologist", "Dermatologist"),
        ("neurologist", "Neurologist"),
        ("orthopedic", "Orthopedic"),
        ("pediatrician", "Pediatrician"),
        ("gynecologist", "Gynecologist"),
        ("psychiatrist", "Psychiatrist"),
        ("dentist", "Dentist"),
        ("general_physician", "General Physician"),
    ]

    specialization = models.CharField(
        max_length=50,
        choices=SPECIALIZATION_CHOICES,
        default="general_physician"
    )
    phone_number = models.CharField(max_length=15)
    address = models.TextField()
    
    fees = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.ImageField(upload_to='doctor_images/', blank=True, null=True)
    bio = models.TextField(blank=True)
    def __str__(self):
        return f"Dr. {self.first_name} {self.last_name} - {self.specialization}"

class Availability(models.Model):
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE)
    is_available = models.BooleanField(default=True)
    start_time = models.TimeField()
    end_time = models.TimeField()
    date = models.DateField()
    
    def __str__(self):
        return f"{self.doctor} - {self.date} {self.start_time}-{self.end_time}"