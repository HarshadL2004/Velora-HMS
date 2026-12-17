from django.urls import path
from .views import (
    DoctorListView,
    DoctorProfileView,
    DoctorAvailabilityView,
    DoctorAvailabilityDetailView,
    PatientDoctorSlotView,
    ProfileStatusView,
)

urlpatterns = [
    path("doctors/", DoctorListView.as_view()),
    path("doctor/profile/", DoctorProfileView.as_view()),
    path("doctor/availability/", DoctorAvailabilityView.as_view()),
    path(
        "doctor/availability/<int:availability_id>/",
        DoctorAvailabilityDetailView.as_view(),
    ),
    path("doctor/<int:doctor_id>/slots/", PatientDoctorSlotView.as_view()),
   
    path("profile-status/", ProfileStatusView.as_view()),
]
