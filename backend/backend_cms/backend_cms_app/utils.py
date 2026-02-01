from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response
from django.db.models import Sum
from django.db import transaction
from .models import *

from decimal import Decimal


def handle_billing_for_prescription(consultation):
    """
    Automatically creates billing when prescription is created.
    Consultation fee is taken from doctor profile.
    """

    # Prevent duplicate billing
    if hasattr(consultation, 'billing'):
        return consultation.billing

    doctor_profile = consultation.appointment.doctor

    consultation_fee = doctor_profile.consultation_fee or Decimal("0.00")

    billing = Billing.objects.create(
        consultation=consultation,
        consultation_amount=consultation_fee,
        medicine_amount=Decimal("0.00"),
        lab_amount=Decimal("0.00"),
        total_amount=consultation_fee
    )

    return billing




def create_or_update_billing_for_consultation(consultation):
    appointment = consultation.appointment
    doctor = appointment.doctor
    patient = appointment.patient

    consultation_fee = doctor.consultation_fee or 0

    billing, created = Billing.objects.get_or_create(
        consultation=consultation,
        defaults={
            "doctor": doctor,
            "patient": patient,
            "consultation_fee": consultation_fee,
        }
    )

    # If billing already exists, update consultation fee (safety)
    if not created:
        billing.consultation_fee = consultation_fee

    billing.save()  # 🔥 triggers charge + total calculation
    return billing


def calculate_prescription_charges(prescription):
    medicine_total = 0
    test_total = 0

    for item in prescription.items.all():
        if item.medicine_variant:
            medicine_total += item.medicine_variant.price
        if item.medical_test:
            test_total += item.medical_test.price

    return medicine_total, test_total





class CustomPagination(PageNumberPagination):
    page_size = 10  # default items per page
    page_size_query_param = 'page_size'  # frontend can override
    max_page_size = 10

    def get_paginated_response(self, data):
        return Response({
            "success": True,
            "count": self.page.paginator.count,
            "total_pages": self.page.paginator.num_pages,
            "current_page": self.page.number,
            "next": self.get_next_link(),
            "previous": self.get_previous_link(),
            "data": data
        })

def paginate_queryset(request, queryset, serializer_class):
    paginator = CustomPagination()
    page = paginator.paginate_queryset(queryset, request)

    serializer = serializer_class(page, many=True)
    return paginator.get_paginated_response(serializer.data)



# def paginate_queryset(request, queryset, serializer_class):
#     paginator = CustomPagination()
#     page = paginator.paginate_queryset(queryset, request)

#     if page is not None:
#         serializer = serializer_class(page, many=True)
#         return paginator.get_paginated_response(serializer.data)

#     # fallback (no pagination)
#     serializer = serializer_class(queryset, many=True)
#     return Response({
#         "success": True,
#         "data": serializer.data
#     })



def error_response(message="Something went wrong", errors=None, status_code=500):
    return Response(
        {
            "success": False,
            "message": message,
            "errors": errors,
        },
        status=status_code
    )





