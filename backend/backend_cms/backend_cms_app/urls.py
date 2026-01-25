from django.urls import path
from .views import *

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    path("register/", RegisterView.as_view()),
    path("login/", LoginView.as_view()),

    path("send-otp/", SendOTPView.as_view()),
    path("verify-otp/", VerifyOTPView.as_view()),
    path("reset-password/", ResetPasswordView.as_view()),

    path("profile/", ProfileView.as_view()),

    path("department/", DepartmentAPIView.as_view()),
    path("department/<int:id>/", DepartmentAPIView.as_view()),

    path("doctorprofile/", DoctorProfileAPIView.as_view()),
    path("doctorprofile/<int:id>/", DoctorProfileAPIView.as_view()),

    path('allusers/', AllUsersAPIView.as_view()),

    path("patientprofile/", PatientProfileAPIView.as_view()),
    path("patientprofile/<int:id>/", PatientProfileAPIView.as_view()),

    path("receptionistprofile/", ReceptionistProfileAPIView.as_view()),
    path("receptionistprofile/<int:id>/", ReceptionistProfileAPIView.as_view()),

    path("medicaltest/", MedicalTestAPIView.as_view()),
    path("medicaltest/<int:id>/", MedicalTestAPIView.as_view()),

    path("medicine/", MedicineAPIView.as_view()),
    path("medicine/<int:id>/", MedicineAPIView.as_view()),

    path("prescriptions/", PrescriptionAPIView.as_view()),
    path("prescriptions/<int:id>/", PrescriptionAPIView.as_view()),

    path("doctor-availability/", DoctorAvailabilityAPIView.as_view()),
    path("doctor-availability/<int:id>/", DoctorAvailabilityAPIView.as_view()),

    path("appointment/", AppointmentAPIView.as_view()),
    path("appointment/<int:id>/", AppointmentAPIView.as_view()),

    path("consultation/", ConsultationAPIView.as_view()),
    path("consultation/<int:appointment_id>/", ConsultationAPIView.as_view()),
    path("consultation/<int:consultation_id>/prescription/", PrescriptionAPIView.as_view()),

    path("billing/<int:consultation_id>/", BillingAPIView.as_view()),
    path("billing/", BillingFetchAPIView.as_view()),

    path("admin/dashboard-stats/", AdminDashboardStatsAPIView.as_view()),
    path("receptionist/dashboard/", ReceptionistDashboardAPIView.as_view()),
    
    # path("medicine-variant/",MedicineVariantAPIView.as_view()),

    

    path('appointments/',PatientAppointmentsAPIView.as_view(),name='patient-appointments'),
    path('patient/prescriptions/',PatientPrescriptionsAPIView.as_view(),name='patient-prescriptions'),
    path("patient/dashboard/", PatientDashboardAPIView.as_view()),

    

    path("doctor/appointments/", DoctorAppointmentsAPIView.as_view()),
    path("doctor/appointments/pending/", DoctorPendingAppointmentsAPIView.as_view()),
    path("doctor/consultations/", DoctorConsultedAppointmentsAPIView.as_view()),
    path("consultation/<int:appointment_id>/", ConsultationAPIView.as_view()),
    path("doctor/prescription/<int:consultation_id>/", PrescriptionAPIView.as_view()),
    path("doctor/billing/<int:consultation_id>/", BillingAPIView.as_view()),
   
    path("doctor/dashboard-stats/",DoctorDashboardStatsAPIView.as_view()),

    path("patients/<int:patient_id>/appointments/", PatientAppointmentsHistoryAPIView.as_view()),
    




]
