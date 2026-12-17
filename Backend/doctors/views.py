from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.db.models import Q
from django.shortcuts import get_object_or_404
from django.utils import timezone


from .models import Doctor, Availability
from appointments.models import Appointment
from .serializers import (
    DoctorSerializer,
    AvailabilitySerializer,
)


class IsDoctor(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.is_staff
        )


class DoctorListView(APIView):
    serializer_class = DoctorSerializer
    permission_classes = [permissions.AllowAny]
    
    def get(self, request):
        doctors = Doctor.objects.all()
        serializer = DoctorSerializer(doctors, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class DoctorProfileView(APIView):
    serializer_class = DoctorSerializer
    permission_classes = [IsDoctor]

    def get(self, request):
        doctor = get_object_or_404(Doctor, user=request.user)
        serializer = DoctorSerializer(doctor)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        if Doctor.objects.filter(user=request.user).exists():
            return Response(
                {"detail": "A doctor profile already exists."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = DoctorSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class DoctorAvailabilityView(APIView):
    serializer_class = AvailabilitySerializer
    permission_classes = [IsDoctor]

    def get(self, request):
        doctor = get_object_or_404(Doctor, user=request.user)
        availability = Availability.objects.filter(doctor=doctor).order_by(
            "date", "start_time"
        )
        serializer = AvailabilitySerializer(availability, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        doctor = get_object_or_404(Doctor, user=request.user)
        serializer = AvailabilitySerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(doctor=doctor)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)    
    

class DoctorAvailabilityDetailView(APIView):
    permission_classes = [IsDoctor]

    def delete(self, request, availability_id):
        availability = get_object_or_404(
            Availability,
            pk=availability_id,
            doctor__user=request.user,
        )
        if Appointment.objects.filter(availability=availability).exists():
            return Response(
                {"detail": "A booked availability slot cannot be removed."},
                status=status.HTTP_409_CONFLICT,
            )
        availability.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class PatientDoctorSlotView(APIView):
    serializer_class = AvailabilitySerializer
    permission_classes = [permissions.AllowAny]

    def get(self, request, doctor_id):
        now = timezone.localtime()
        slots = Availability.objects.filter(
            doctor_id=doctor_id,
            is_available=True,
        ).filter(
            Q(date__gt=now.date())
            | Q(date=now.date(), start_time__gt=now.time())
        ).order_by("date", "start_time")

        serializer = AvailabilitySerializer(slots, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)    
    
class ProfileStatusView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        is_doctor = request.user.is_staff
        has_doctor_profile = (
            Doctor.objects.filter(user=request.user).exists() if is_doctor else False
        )
        return Response(
            {
                "is_doctor": is_doctor,
                "has_doctor_profile": has_doctor_profile,
             }
        )