from django.db import IntegrityError, transaction
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import permissions, serializers, status
from rest_framework.response import Response
from rest_framework.views import APIView

from doctors.models import Availability

from .models import Appointment


class IsPatient(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and not request.user.is_staff
        )


class AppointmentSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(source="patient.username", read_only=True)
    doctor_name = serializers.SerializerMethodField()
    specialization = serializers.CharField(
        source="availability.doctor.specialization",
        read_only=True,
    )
    date = serializers.DateField(source="availability.date", read_only=True)
    start_time = serializers.TimeField(
        source="availability.start_time",
        read_only=True,
    )
    end_time = serializers.TimeField(
        source="availability.end_time",
        read_only=True,
    )

    class Meta:
        model = Appointment
        fields = [
            "id",
            "patient_name",
            "doctor_name",
            "specialization",
            "date",
            "start_time",
            "end_time",
            "status",
            "created_at",
        ]

    def get_doctor_name(self, appointment):
        doctor = appointment.availability.doctor
        return f"Dr. {doctor.first_name} {doctor.last_name}"


class AppointmentBookingSerializer(serializers.Serializer):
    availability_id = serializers.IntegerField(min_value=1)


class AppointmentListCreateView(APIView):
    def get_permissions(self):
        if self.request.method == "POST":
            return [IsPatient()]
        return [permissions.IsAuthenticated()]

    def get(self, request):
        appointments = Appointment.objects.select_related(
            "patient",
            "availability__doctor",
        )
        if request.user.is_staff:
            appointments = appointments.filter(
                availability__doctor__user=request.user
            )
        else:
            appointments = appointments.filter(patient=request.user)

        appointments = appointments.order_by(
            "availability__date",
            "availability__start_time",
        )
        return Response(
            AppointmentSerializer(appointments, many=True).data,
            status=status.HTTP_200_OK,
        )

    def post(self, request):
        booking = AppointmentBookingSerializer(data=request.data)
        if not booking.is_valid():
            return Response(booking.errors, status=status.HTTP_400_BAD_REQUEST)

        try:
            with transaction.atomic():
                availability = get_object_or_404(
                    Availability.objects.select_for_update(),
                    pk=booking.validated_data["availability_id"],
                )
                now = timezone.localtime()
                if (
                    not availability.is_available
                    or availability.date < now.date()
                    or (
                        availability.date == now.date()
                        and availability.start_time <= now.time()
                    )
                    or Appointment.objects.filter(availability=availability).exists()
                ):
                    return Response(
                        {"detail": "This appointment slot is no longer available."},
                        status=status.HTTP_409_CONFLICT,
                    )

                appointment = Appointment.objects.create(
                    patient=request.user,
                    availability=availability,
                )
                availability.is_available = False
                availability.save(update_fields=["is_available"])
        except IntegrityError:
            return Response(
                {"detail": "This appointment slot has already been booked."},
                status=status.HTTP_409_CONFLICT,
            )

        return Response(
            AppointmentSerializer(appointment).data,
            status=status.HTTP_201_CREATED,
        )
