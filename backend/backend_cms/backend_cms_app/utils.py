from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response
from django.db.models import Sum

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
    page_size = 50  # default items per page
    page_size_query_param = 'page_size'  # frontend can override
    max_page_size = 50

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


def error_response(message="Something went wrong", errors=None, status_code=500):
    return Response(
        {
            "success": False,
            "message": message,
            "errors": errors,
        },
        status=status_code
    )





