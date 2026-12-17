from rest_framework import serializers
from .models import Doctor, Availability
from django.contrib.auth.models import User


class DoctorSerializer(serializers.ModelSerializer):

    username = serializers.CharField(source="user.username", read_only=True)
    email = serializers.EmailField(source="user.email", read_only=True)

    class Meta:
        model = Doctor
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "specialization",
            "phone_number",
            "address",
            "fees",
            "image",
            "bio",
        ]

class AvailabilitySerializer(serializers.ModelSerializer):
    doctor_name = serializers.CharField(
        source="doctor.user.username",
        read_only=True
    )

    class Meta:
        model = Availability
        fields = [
            "id",
            "doctor",
            "doctor_name",
            "date",
            "start_time",
            "end_time",
            "is_available",
        ]
        read_only_fields = ["doctor"]

class DoctorWithAvailabilitySerializer(serializers.ModelSerializer):
    availability = AvailabilitySerializer(
        source="availability_set",
        many=True,
        read_only=True
    )

    class Meta:
        model = Doctor
        fields = [
            "id",
            "first_name",
            "last_name",
            "specialization",
            "fees",
            "availability",
        ]
