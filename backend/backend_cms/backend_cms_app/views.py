from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import *
from .models import *
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from rest_framework.permissions import IsAuthenticated
import random
from django.core.mail import send_mail
from rest_framework.permissions import(
  AllowAny,
  IsAuthenticated,
  IsAdminUser,
  IsAuthenticatedOrReadOnly,
  BasePermission,
)
from django.utils.timezone import now
from .permissions import *
from .utils import *
from django.shortcuts import get_object_or_404
from django.db.models import Q
from rest_framework_simplejwt.authentication import JWTAuthentication
from datetime import date
from django.utils import timezone

class RegisterView(APIView):
    permission_classes = [IsAuthenticated]  # Only logged-in users can register

    def post(self, request):
        try:
            role_to_create = request.data.get("role")

            # Check who can create this role
            user = request.user

            if role_to_create in ["DOCTOR", "RECEPTIONIST"]:
                if not user.is_superuser:
                    return Response(
                        {"success": False, "message": "Only admin can register doctors or receptionists"},
                        status=status.HTTP_403_FORBIDDEN
                    )

            elif role_to_create == "PATIENT":
                if not user.is_superuser and user.role != "RECEPTIONIST":
                    return Response(
                        {"success": False, "message": "Only admin or receptionist can register patients"},
                        status=status.HTTP_403_FORBIDDEN
                    )

            elif role_to_create == "ADMIN":
                return Response(
                    {"success": False, "message": "Admin cannot be registered via this endpoint"},
                    status=status.HTTP_403_FORBIDDEN
                )

            serializer = RegisterSerializer(data=request.data)
            if not serializer.is_valid():
                return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

            new_user = serializer.save()

            doctor_profile = None
            receptionist_profile = None
            patient_profile = None
            
            

            # Create profile automatically
            if new_user.role == "DOCTOR":
                doctor_profile = DoctorProfile.objects.create(user=new_user)
            elif new_user.role == "RECEPTIONIST":
                receptionist_profile = ReceptionistProfile.objects.create(user=new_user)
            elif new_user.role == "PATIENT":
                patient_profile = PatientProfile.objects.create(user=new_user)

            return Response({
                "success": True,
                "message": "User registered successfully",
                "role": new_user.role,
                "email": new_user.email,
                "user_id": new_user.id,
                "doctor_id": doctor_profile.id if doctor_profile else None,
                "receptionist_id": receptionist_profile.id if receptionist_profile else None,
                "patient_id": patient_profile.id if patient_profile else None,
                }, status=status.HTTP_201_CREATED)

        except Exception as e:
            return Response({
                "success": False,
                "message": "Error while registering",
                "errors": str(e),
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)



class LoginView(APIView):
    permission_classes = []

    def post(self, request):
        try:
            email = request.data.get("email")
            password = request.data.get("password")

            user = authenticate(email=email, password=password)

            if not user or not user.is_active:
                return Response(
                    {"success": False, "message": "Invalid credentials"},
                    status=status.HTTP_401_UNAUTHORIZED
                )

            if not user.is_active:
                return Response(
                    {"success": False, "message": "Account inactive"},
                    status=status.HTTP_403_FORBIDDEN
                )

            refresh = RefreshToken.for_user(user)

            if user.is_superuser:
                role = "ADMIN"
            else:
                role = user.role

            return Response({
                "success": True,
                "message": "Login successful",
                "access": str(refresh.access_token),
                "refresh": str(refresh),
                "role": role,
                "email": user.email,
            })

        except Exception as e:
            return Response({
                "success": False,
                "message": "Error during login",
                "errors": str(e),      
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        

class SendOTPView(APIView):
    permission_classes = []

    def post(self, request):
        try:
            email = request.data.get("email")
            user = User.objects.filter(email=email).first()

            if not user:
                return Response(
                    {"message": "User not found"},
                    status=status.HTTP_404_NOT_FOUND
                )

            otp = random.randint(100000, 999999)

            UserOTP.objects.filter(user=user).delete()
            UserOTP.objects.create(user=user, otp=otp)


            
            send_mail(
                subject="Your OTP for password reset",
                message=f"Your OTP is: {otp}",
                from_email=None,  # uses DEFAULT_FROM_EMAIL
                recipient_list=[email],
                fail_silently=False,
            )

            return Response({
                "success": True,
                "message": "OTP sent successfully"

                })
        
        except Exception as e:
            return Response({
                "success": False,
                "message": "Error while sending OTP",
                "errors": str(e),      
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        


class VerifyOTPView(APIView):
    permission_classes = []

    def post(self, request):
        try:
            email = request.data.get("email")
            otp = request.data.get("otp")

            if not email or not otp:
                return Response(
                    {"message": "Email and OTP are required"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            user = User.objects.filter(email=email).first()
            if not user:
                return Response({"message": "User not found"}, status=404)

            otp_obj = UserOTP.objects.filter(
                user=user,
                otp=int(otp),
                is_verified=False
            ).first()

            if not otp_obj:
                return Response({"message": "Invalid OTP"}, status=400)

            # expiry check
            expiry_time = timezone.now() - timedelta(minutes=5)
            if otp_obj.created_at < expiry_time:
                return Response({"message": "OTP expired"}, status=400)

            otp_obj.is_verified = True
            otp_obj.save()

            return Response({
                "success": True,
                "message": "OTP verified successfully"
            })

        except Exception as e:
            return Response({
                "success": False,
                "message": "Error during verification",
                "errors": str(e),
            }, status=500)

class ResetPasswordView(APIView):
    permission_classes = []

    def post(self, request):
        try:
            email = request.data.get("email")
            otp = request.data.get("otp")
            new_password = request.data.get("password")

            # if not email or not otp or not new_password:
            #     return Response(
            #         {"message": "Email, OTP and password are required"},
            #         status=status.HTTP_400_BAD_REQUEST
            #     )

            user = User.objects.filter(email=email).first()
            if not user:
                return Response({"message": "User not found"}, status=404)

            otp_obj = UserOTP.objects.filter(
                user=user,
                otp=int(otp),
                is_verified=True
            ).first()

            if not otp_obj:
                return Response(
                    {"message": "OTP not verified"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            user.set_password(new_password)
            user.save()

            otp_obj.delete()  # important

            return Response({
                "success": True,
                "message": "Password reset successful"
            })

        except Exception as e:
            return Response({
                "success": False,
                "message": "Error resetting the password",
                "errors": str(e),
            }, status=500)


class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            user = request.user

            if user.role == "DOCTOR":
                profile = DoctorProfile.objects.get(user=user)
                serializer = DoctorProfileSerializer(profile)

            elif user.role == "PATIENT":
                profile = PatientProfile.objects.get(user=user)
                serializer = PatientProfileSerializer(profile)

            elif user.role == "RECEPTIONIST":
                profile = ReceptionistProfile.objects.get(user=user)
                serializer = ReceptionistProfileSerializer(profile)

            else:  # ADMIN
                serializer = UserSerializer(user)

            return Response(serializer.data)
        
        except Exception as e:
            return Response({
                "success": False,
                "message": "Error fetching details",
                "errors": str(e),      
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        

class DepartmentAPIView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAdminUserOnly]

    def post(self, request):
        try:
            department = request.data
            serializer = DepartmentSerializer(data = department)
            if serializer.is_valid():
                serializer.save()
                return Response({
                    "success": True,
                    "message": "Department created successfully",
                    "data": serializer.data
                },status=status.HTTP_200_OK)
            return Response(serializer.errors)

        except Exception as e:
            return error_response(errors=str(e))

    def get(self, request):
        # try:
        #     search = request.query_params.get('search')
        #     department = Department.objects.filter(is_active=True)

        #     if search:
        #         department = Department.objects.filter(Q(name__icontains=search) | Q(description__icontains=search))
        #     else:
        #         department = Department.objects.filter(is_active=True).order_by('-id')
            
        #     return paginate_queryset(request, department, DepartmentSerializer)
            
        #     # return Response({
        #     #     "success": True,
        #     #     "message": "Department fetched successfully",
        #     #     "data": serializer.data
        #     # },status=status.HTTP_200_OK)
        
        # except Exception as e:
        #     return error_response(errors=str(e))

        try:
            search = request.query_params.get('search')

            department = Department.objects.filter(is_active=True)

            if search:
                department = department.filter(
                    Q(name__icontains=search) |
                    Q(description__icontains=search)
                )

            department = department.order_by('-id')

            return paginate_queryset(request, department, DepartmentSerializer)

        except Exception as e:
            return error_response(errors=str(e))
            
    def put(self, request, id):
        try:
            department = Department.objects.get(id=id)
            department_data = request.data
            serializer = DepartmentSerializer(department, data=department_data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response({
                "success": True,
                "message": "Department updated successfully",
                "data" : serializer.data
            },status=status.HTTP_200_OK)
                
            return Response(serializer.errors)
        
        except Exception as e:
            return error_response(errors=str(e))
            
        
    def delete(self, request, id):
        try:
            department = Department.objects.get(id=id)
            department.is_active = False
            department.save()
            return Response({
                "success": True,
                "message": "Department deleted successfully",
            },status=status.HTTP_200_OK)
        
        except Exception as e:
            return error_response(errors=str(e))



class DoctorProfileAPIView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAdminOrReceptionist]

    
    def get(self, request, id=None):
        try:
            if id:
            # search = request.query_params.get('search')
                doctor = get_object_or_404(DoctorProfile, id=id, is_available=True)
                serializer = DoctorProfileSerializer(doctor)
                
                return Response({
                    "success": True,
                    "message": "Doctor Profile details fetched successfully",
                    "data": serializer.data
                },status=status.HTTP_200_OK)
            else:
                
                # serializer = DoctorProfileSerializer(profile, many=True)
                
                search = request.query_params.get('search')

                profile = DoctorProfile.objects.filter(is_available=True)

                if search:
                    profile = profile.filter(
                        Q(name__icontains=search) |
                        Q(specialization__icontains=search)
                    )

                profile = profile.order_by('-id')
                return paginate_queryset(request, profile, DoctorProfileSerializer)


            
        except Exception as e:
            return error_response(errors=str(e))
        
    def put(self, request, id):
        try:
            doctor = DoctorProfile.objects.get(id=id)
            doctor_data = request.data
            serializer = DoctorProfileSerializer(doctor, data=doctor_data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response({
                "success": True,
                "message": "Doctor Profile updated successfully",
                "data" : serializer.data
            },status=status.HTTP_200_OK)
                
            return Response(serializer.errors)
        
        except Exception as e:
            return error_response(errors=str(e))
            
        
    def delete(self, request, id):
        try:
            doctor = DoctorProfile.objects.get(id=id)
            doctor.is_available = False
            # doctor.delete()
            doctor.save()
            user = doctor.user
            user.is_active = False
            user.save()
            return Response({
                "success": True,
                "message": "Doctor Profile deleted successfully",
            },status=status.HTTP_200_OK)
        
        except Exception as e:
            return error_response(errors=str(e))

class AllUsersAPIView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAdminUserOnly]

    
    def get(self, request):
        try:
            # search = request.query_params.get('search')
            
            # serializer = UserSerializer(user, many=True)

            search = request.query_params.get('search')

            user = User.objects.filter(is_active=True)

            if search:
                user = user.filter(
                    Q(email__icontains=search) |
                    Q(role__icontains=search) |
                    Q(id__icontains=search) 
                )

            user = user.order_by('-id')
            return paginate_queryset(request, user, UserSerializer)

            
            return Response({
                "success": True,
                "message": "Users fetched successfully",
                "data": serializer.data
            },status=status.HTTP_200_OK)
        
        except Exception as e:
            return error_response(errors=str(e))


class PatientProfileAPIView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAdminOrReceptionist]

    
    def get(self, request, id=None):
        try:
            if id:
            # search = request.query_params.get('search')
                patient = get_object_or_404(PatientProfile, id=id, is_active=True)
                serializer = PatientProfileSerializer(patient)
                
                return Response({
                    "success": True,
                    "message": "Patient's Profile details fetched successfully",
                    "data": serializer.data
                },status=status.HTTP_200_OK)
            else:
                search = request.query_params.get('search')

                profile = PatientProfile.objects.filter(is_active=True)

                if search:
                    profile = profile.filter(
                        Q(name__icontains=search) 
                    )

                profile = profile.order_by('-id')
                return paginate_queryset(request, profile, PatientProfileSerializer)

            
        except Exception as e:
            return error_response(errors=str(e))
        
    def put(self, request, id):
        try:
            patient = PatientProfile.objects.get(id=id)
            patient_data = request.data
            serializer = PatientProfileSerializer(patient, data=patient_data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response({
                "success": True,
                "message": "Patient's Profile updated successfully",
                "data" : serializer.data
            },status=status.HTTP_200_OK)
                
            return Response(serializer.errors)
        
        except Exception as e:
            return error_response(errors=str(e))
            
        
    def delete(self, request, id):
        try:
            patient = PatientProfile.objects.get(id=id)
            patient.is_active = False
            # patient.delete()
            patient.save()
            user = patient.user
            user.is_active = False
            user.save()
            return Response({
                "success": True,
                "message": "Patient's Profile deleted successfully",
            },status=status.HTTP_200_OK)
        
        except Exception as e:
            return error_response(errors=str(e))
        
class ReceptionistProfileAPIView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAdminUserOnly]

    
    def get(self, request, id=None):
        try:
            if id:
            # search = request.query_params.get('search')
                receptionist = get_object_or_404(ReceptionistProfile, id=id, is_active=True)
                serializer = ReceptionistProfileSerializer(receptionist)
                
                return Response({
                    "success": True,
                    "message": "Receptionist's Profile details fetched successfully",
                    "data": serializer.data
                },status=status.HTTP_200_OK)
            
            else:
                search = request.query_params.get('search')

                profile = ReceptionistProfile.objects.filter(is_active=True)

                if search:
                    profile = profile.filter(
                        Q(name__icontains=search) 
                    )

                profile = profile.order_by('-id')
                return paginate_queryset(request, profile, ReceptionistProfileSerializer)

            
        except Exception as e:
            return error_response(errors=str(e))
        
    def put(self, request, id):
        try:
            receptionist = ReceptionistProfile.objects.get(id=id)
            receptionist_data = request.data
            serializer = ReceptionistProfileSerializer(receptionist, data=receptionist_data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response({
                "success": True,
                "message": "Receptionist's Profile updated successfully",
                "data" : serializer.data
            },status=status.HTTP_200_OK)
                
            return Response(serializer.errors)
        
        except Exception as e:
            return error_response(errors=str(e))
            
        
    def delete(self, request, id):
        try:
            receptionist = ReceptionistProfile.objects.get(id=id)
            receptionist.is_active = False
            # receptionist.delete()
            receptionist.save()
            user = receptionist.user
            user.is_active = False
            user.save()
            return Response({
                "success": True,
                "message": "Patient's Profile deleted successfully",
            },status=status.HTTP_200_OK)
        
        except Exception as e:
            return error_response(errors=str(e))
        

class MedicalTestAPIView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAdminOrReceptionistOrDoctor]

    def post(self, request):
        try:
            test = request.data
            serializer = MedicalTestSerializer(data = test)
            if serializer.is_valid():
                serializer.save()
                return Response({
                    "success": True,
                    "message": "Medical Test created successfully",
                    "data": serializer.data
                },status=status.HTTP_200_OK)
            return Response(serializer.errors)

        except Exception as e:
            return error_response(errors=str(e))

    def get(self, request):

        try:
            search = request.query_params.get('search')

            test = MedicalTest.objects.filter(is_active=True)

            if search:
                test = test.filter(
                    Q(name__icontains=search) |
                    Q(description__icontains=search)
                )

            test = test.order_by('-id')

            return paginate_queryset(request, test, MedicalTestSerializer)

        except Exception as e:
            return error_response(errors=str(e))

        
        
    def put(self, request, id):
        try:
            test = MedicalTest.objects.get(id=id)
            test_data = request.data
            serializer = MedicalTestSerializer(test, data=test_data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response({
                "success": True,
                "message": "Medical test updated successfully",
                "data" : serializer.data
            },status=status.HTTP_200_OK)
                
            return Response(serializer.errors)
        
        except Exception as e:
            return error_response(errors=str(e))
            
        
    def delete(self, request, id):
        try:
            test = MedicalTest.objects.get(id=id)
            test.is_active = False
            test.save()
            return Response({
                "success": True,
                "message": "Medical Test deleted successfully",
            },status=status.HTTP_200_OK)
        
        except Exception as e:
            return error_response(errors=str(e))


class MedicineAPIView(APIView):
    permission_classes = [IsAdminOrReceptionistOrDoctor]

    #  GET (list OR detail)
    def get(self, request, id=None):

        try:
            if id:
                medicine = get_object_or_404(
                    Medicine.objects.prefetch_related("variants").filter(is_active=True),
                    id=id
                )
                serializer = MedicineSerializer(medicine)
                return Response({
                "success": True,
                "message": "Medicine fetched successfully",
                "data": serializer.data
            }, status=status.HTTP_200_OK)

            else:
                search = request.query_params.get('search')

                medicines = Medicine.objects.prefetch_related("variants").filter(is_active=True)

                if search:
                    medicines = medicines.filter(
                        Q(name__icontains=search) |
                        Q(description__icontains=search)
                    )

                medicines = medicines.order_by('-id')
                return paginate_queryset(request, medicines, MedicineSerializer)

        except Exception as e:
            return error_response(errors=str(e))

    # POST (create medicine + variants)  already working
    def post(self, request):
        try:
            data = request.data
            variants_data = data.get("variants", [])

            if not variants_data:
                return Response(
                    {"error": "Medicine must have at least one variant"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            medicine = Medicine.objects.create(
                name=data.get("name"),
                description=data.get("description", ""),
                is_active=data.get("is_active", True)
            )

            for variant in variants_data:
                MedicineVariant.objects.create(
                    medicine=medicine,
                    dosage=variant["dosage"],
                    price=variant["price"],
                    stock_quantity=variant["stock_quantity"]
                )

            medicine.refresh_from_db()

            serializer = MedicineSerializer(medicine)

            return Response({
                "success": True,
                "message": "Medicine created with variants",
                "data": serializer.data
            }, status=status.HTTP_201_CREATED)

        except Exception as e:
            return error_response(errors=str(e))

    def put(self, request, id):
        try:
            medicine = get_object_or_404(Medicine, id=id)

            #  Update medicine fields
            medicine.name = request.data.get("name", medicine.name)
            medicine.description = request.data.get("description", medicine.description)
            medicine.is_active = request.data.get("is_active", medicine.is_active)
            medicine.save()

            variants_data = request.data.get("variants", [])

            existing_variant_ids = []

            for variant_data in variants_data:
                variant_id = variant_data.get("id")

                if variant_id:
                    #  Update existing variant
                    variant = get_object_or_404(
                        MedicineVariant,
                        id=variant_id,
                        medicine=medicine
                    )

                    variant.dosage = variant_data.get("dosage", variant.dosage)
                    variant.price = variant_data.get("price", variant.price)
                    variant.stock_quantity = variant_data.get(
                        "stock_quantity", variant.stock_quantity
                    )
                    variant.save()

                    existing_variant_ids.append(variant.id)

                else:
                    #  Create new variant
                    new_variant = MedicineVariant.objects.create(
                        medicine=medicine,
                        dosage=variant_data["dosage"],
                        price=variant_data["price"],
                        stock_quantity=variant_data["stock_quantity"]
                    )
                    existing_variant_ids.append(new_variant.id)

            #  OPTIONAL: Remove variants not sent in request
            # MedicineVariant.objects.filter(
            #     medicine=medicine
            # ).exclude(id__in=existing_variant_ids).delete()

            medicine.refresh_from_db()
            serializer = MedicineSerializer(medicine)

            return Response({
                "success": True,
                "message": "Medicine and variants updated successfully",
                "data": serializer.data
            }, status=status.HTTP_200_OK)

        except Exception as e:
            return error_response(errors=str(e))


    # 🔹 DELETE (soft delete recommended)
    def delete(self, request, id):
        try:
            medicine = get_object_or_404(Medicine, id=id)

            medicine.is_active = False
            medicine.save()

            return Response({
                "success": True,
                "message": "Medicine deleted successfully"
            }, status=status.HTTP_204_NO_CONTENT)


        except Exception as e:
            return error_response(errors=str(e))


        


class DoctorAvailabilityAPIView(APIView):
    permission_classes = [IsAdminOrReceptionist]

    def get(self, request, id=None):
        try:
            qs = DoctorAvailability.objects.filter(is_active=True)

            if id:
                availability = get_object_or_404(qs, id=id)
                serializer = DoctorAvailabilitySerializer(availability)
            else:
                # serializer = DoctorAvailabilitySerializer(qs, many=True)
                search = request.query_params.get("search")

               
                if search:
                    qs = qs.filter(
                        Q(day__icontains=search) |
                        Q(doctor__name__icontains=search) )

                qs = qs.order_by("-id")

                return paginate_queryset(request, qs, DoctorAvailabilitySerializer)

            return Response({
            "success": True,
            "data": serializer.data
            }, status=status.HTTP_200_OK)
    
        except Exception as e:
            return error_response(errors=str(e))


    def post(self, request):
        try:
            serializer = DoctorAvailabilitySerializer(data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response({
                    "success": True,
                    "message": "Doctor availability created",
                    "data": serializer.data
                }, status=status.HTTP_201_CREATED)

            return Response({
                "success": False,
                "errors": serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)

        except Exception as e:
            return error_response(errors=str(e))

    def put(self, request, id):
        try:
            availability = get_object_or_404(DoctorAvailability, id=id)
            serializer = DoctorAvailabilitySerializer(
                availability, data=request.data, partial=True
            )
            if serializer.is_valid():
                serializer.save()
                return Response({
                    "success": True,
                    "message": "Doctor availability updated",
                    "data": serializer.data
                }, status=status.HTTP_200_OK)

            return Response({
                "success": False,
                "errors": serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)
        
        except Exception as e:
            return error_response(errors=str(e))

    def delete(self, request, id):
        try:
            availability = get_object_or_404(DoctorAvailability, id=id)
            availability.is_active=False
            availability.save()
            return Response({
                "success": True,
                "message": "Doctor availability deleted"
            }, status=status.HTTP_204_NO_CONTENT)
        
        except Exception as e:
            return error_response(errors=str(e))


class AppointmentAPIView(APIView):
    permission_classes = [IsAdminOrReceptionist]

    def get(self, request, id=None):
        try:
            qs = Appointment.objects.filter(is_active=True)

            if id:
                appointment = get_object_or_404(qs, id=id)
                serializer = AppointmentSerializer(appointment)
            else:
                # serializer = AppointmentSerializer(qs, many=True)
                search = request.query_params.get("search")

               
                if search:
                    qs = qs.filter(
                        Q(appointment_date__icontains=search) |
                        Q(doctor__name__icontains=search)|
                        Q(patient__name__icontains=search) )

                qs = qs.order_by("-id")

                return paginate_queryset(request, qs, AppointmentSerializer)


            return Response({
                "success": True,
                "data": serializer.data
            }, status=status.HTTP_200_OK)
        
        except Exception as e:
            return error_response(errors=str(e))

    def post(self, request):
        try:
            serializer = AppointmentSerializer(data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response({
                    "success": True,
                    "message": "Appointment booked",
                    "data": serializer.data
                }, status=status.HTTP_201_CREATED)

            return Response({
                "success": False,
                "errors": serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)
        
        except Exception as e:
            return error_response(errors=str(e))

    def put(self, request, id):
        try:
            appointment = get_object_or_404(Appointment, id=id)
            serializer = AppointmentSerializer(
                appointment, data=request.data, partial=True
            )
            if serializer.is_valid():
                serializer.save()
                return Response({
                    "success": True,
                    "message": "Appointment updated",
                    "data": serializer.data
                }, status=status.HTTP_200_OK)

            return Response({
                "success": False,
                "errors": serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)
        
        except Exception as e:
            return error_response(errors=str(e))
    
    def delete(self, request, id):
        try:
            appointment = get_object_or_404(Appointment, id=id)
            appointment.is_active=False
            appointment.save()
            return Response({
                "success": True,
                "message": "Appointment cancelled"
            }, status=status.HTTP_204_NO_CONTENT)

        except Exception as e:
            return error_response(errors=str(e))


class ConsultationAPIView(APIView):
    permission_classes = [IsDoctorOnly]

    def get(self, request, appointment_id):
        try:
            consultation = get_object_or_404(
                Consultation,
                appointment__id=appointment_id,
                is_active=True
            )
            serializer = ConsultationSerializer(consultation)
            return Response(serializer.data)

        except Exception as e:
            return error_response(errors=str(e))

    def post(self, request, appointment_id):
        try:
            appointment = get_object_or_404(Appointment, id=appointment_id)

            # Only doctor assigned to appointment
            if request.user.role != 'DOCTOR' or appointment.doctor.user != request.user:
                return Response(
                    {"detail": "Not allowed"},
                    status=status.HTTP_403_FORBIDDEN
                )

            #  Prevent duplicate consultation
            if hasattr(appointment, 'consultation'):
                return Response(
                    {"detail": "Consultation already exists"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            #  Validate appointment status
            if appointment.status not in ['CONFIRMED', 'IN_PROGRESS']:
                return Response(
                    {"detail": "Consultation not allowed for this appointment status"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            serializer = ConsultationSerializer(data=request.data)
            serializer.is_valid(raise_exception=True)
            serializer.save(appointment=appointment)

            #  Auto complete appointment
            appointment.status = 'COMPLETED'
            appointment.save()

            return Response(
                {"success": True,
                "message": "Consultation created",
                "data": serializer.data},
                status=status.HTTP_201_CREATED
            )
        
        except Exception as e:
            return error_response(errors=str(e))

    def put(self, request, appointment_id):
        try:
            consultation = get_object_or_404(
                Consultation,
                appointment__id=appointment_id,
                is_active=True
            )

            if request.user.role != 'DOCTOR' or consultation.appointment.doctor.user != request.user:
                return Response(
                    {"detail": "Not allowed"},
                    status=status.HTTP_403_FORBIDDEN
                )

            serializer = ConsultationSerializer(
                consultation,
                data=request.data,
                partial=True
            )
            serializer.is_valid(raise_exception=True)
            serializer.save()

            return Response(
                {"success": True,
                "message": "Consultation updated",
                "data": serializer.data}
            )

        except Exception as e:
            return error_response(errors=str(e))

    def delete(self, request, appointment_id):
        try:
            consultation = get_object_or_404(
                Consultation,
                appointment__id=appointment_id,
                is_active=True
            )

            if request.user.role != 'DOCTOR':
                return Response(
                    {"detail": "Not allowed"},
                    status=status.HTTP_403_FORBIDDEN
                )

            consultation.is_active = False
            consultation.save()

            return Response(
                {"success": True, "message": "Consultation deleted"}
            )
        
        except Exception as e:
            return error_response(errors=str(e))



class PrescriptionAPIView(APIView):
    permission_classes = [IsDoctorOnly]

    # 🔹 GET prescription for a consultation
    def get(self, request, consultation_id):
        try:
            prescription = get_object_or_404(
                Prescription,
                consultation__id=consultation_id,
                is_active=True
            )

            #  Only assigned doctor
            if prescription.consultation.appointment.doctor.user != request.user:
                return Response(
                    {"detail": "Not allowed"},
                    status=status.HTTP_403_FORBIDDEN
                )

            serializer = PrescriptionSerializer(prescription)
            return Response(
                {"success": True, "data": serializer.data},
                status=status.HTTP_200_OK
            )

        except Exception as e:
            return error_response(errors=str(e))

    # 🔹 CREATE prescription + items
    def post(self, request, consultation_id):
        try:
            consultation = get_object_or_404(
                Consultation,
                id=consultation_id,
                is_active=True
            )

            #  Doctor ownership check
            if consultation.appointment.doctor.user != request.user:
                return Response(
                    {"detail": "Not allowed"},
                    status=status.HTTP_403_FORBIDDEN
                )
            #  Prevent duplicate prescription
            # if hasattr(consultation, 'prescription'):
            #     return Response(
            #         {"detail": "Prescription already exists"},
            #         status=status.HTTP_400_BAD_REQUEST
            #     )
            # serializer = PrescriptionSerializer(data=request.data)
            # serializer.is_valid(raise_exception=True)
            # prescription = serializer.save(consultation=consultation)
            # # handle_billing_for_prescription(consultation)
            # create_or_update_billing_for_consultation(consultation)
            if Prescription.objects.filter(
            consultation=consultation,
            is_active=True
            ).exists():
                return Response(
                    {"detail": "Prescription already exists"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            serializer = PrescriptionSerializer(data=request.data)
            serializer.is_valid(raise_exception=True)
            serializer.save(consultation=consultation)

            create_or_update_billing_for_consultation(consultation)
            return Response(
                {
                    "success": True,
                    "message": "Prescription created successfully",
                    "data": serializer.data
                },
                status=status.HTTP_201_CREATED
            )
        
        except Exception as e:
            return error_response(errors=str(e))
        

    #  UPDATE prescription + replace items
    def put(self, request, consultation_id):
        try:
            prescription = get_object_or_404(
                Prescription,
                consultation__id=consultation_id,
                is_active=True
            )

            # Doctor ownership check
            if prescription.consultation.appointment.doctor.user != request.user:
                return Response(
                    {"detail": "Not allowed"},
                    status=status.HTTP_403_FORBIDDEN
                )

            serializer = PrescriptionSerializer(
                prescription,
                data=request.data,
                partial=True
            )
            serializer.is_valid(raise_exception=True)
            serializer.save()

            create_or_update_billing_for_consultation(prescription.consultation)

            

            return Response(
                {
                    "success": True,
                    "message": "Prescription updated successfully",
                    "data": serializer.data
                },
                status=status.HTTP_200_OK
            )
        
        except Exception as e:
            return error_response(errors=str(e))

    #  SOFT DELETE
    def delete(self, request, consultation_id):
        try:
            prescription = get_object_or_404(
                Prescription,
                consultation__id=consultation_id,
                is_active=True
            )

            if prescription.consultation.appointment.doctor.user != request.user:
                return Response(
                    {"detail": "Not allowed"},
                    status=status.HTTP_403_FORBIDDEN
                )

            prescription.is_active = False
            prescription.save()

            return Response(
                {"success": True, "message": "Prescription deleted"},
                status=status.HTTP_204_NO_CONTENT
            )

        except Exception as e:
            return error_response(errors=str(e))


class BillingAPIView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAdminOrReceptionistOrDoctor]

    def get(self, request, consultation_id):
        try:
            billing = get_object_or_404(
                Billing,
                consultation__id=consultation_id,
                is_active=True
            )

            return Response({
                "success": True,
                "data": {
                    "consultation_fee": billing.consultation_fee,
                    "medicine_charges": billing.medicine_charges,
                    "test_charges": billing.test_charges,
                    "total_amount": billing.total_amount,
                    "status": billing.status
                }
            }, status=status.HTTP_200_OK)
        
        except Exception as e:
            return error_response(errors=str(e))


    # def post(self, request, consultation_id):
    #     try:
    #         consultation = get_object_or_404(
    #             Consultation,
    #             id=consultation_id,
    #             is_active=True
    #         )

    #         # ❌ Prevent duplicate billing
    #         if hasattr(consultation, 'billing'):
    #             return Response({
    #                 "success": False,
    #                 "message": "Billing already exists"
    #             }, status=status.HTTP_400_BAD_REQUEST)

    #         # ✅ Prescription must exist
    #         if not hasattr(consultation, 'prescription'):
    #             return Response({
    #                 "success": False,
    #                 "message": "Create prescription before billing"
    #             }, status=status.HTTP_400_BAD_REQUEST)

    #         serializer = BillingSerializer(data=request.data)
    #         if serializer.is_valid():

    #             prescription = consultation.prescription
    #             medicine_charges, test_charges = calculate_prescription_charges(prescription)

    #             appointment = consultation.appointment

    #             billing = Billing.objects.create(
    #                 consultation=consultation,
    #                 patient=appointment.patient,
    #                 doctor=appointment.doctor,
    #                 consultation_fee=serializer.validated_data['consultation_fee'],
    #                 medicine_charges=medicine_charges,
    #                 test_charges=test_charges
    #             )

    #             return Response({
    #                 "success": True,
    #                 "message": "Billing created successfully",
    #                 "data": {
    #                     "consultation_fee": billing.consultation_fee,
    #                     "medicine_charges": billing.medicine_charges,
    #                     "test_charges": billing.test_charges,
    #                     "total_amount": billing.total_amount
    #                 }
    #             }, status=status.HTTP_201_CREATED)

    #         return Response({
    #             "success": False,
    #             "errors": serializer.errors
    #         }, status=status.HTTP_400_BAD_REQUEST)

    #     except Exception as e:
    #         return error_response(errors=str(e))

    
    

    def put(self, request, consultation_id):
        try:
            billing = get_object_or_404(
                Billing,
                consultation__id=consultation_id,
                is_active=True
            )

            serializer = BillingSerializer(
                billing,
                data=request.data,
                partial=True
            )

            if serializer.is_valid():
                serializer.save()  # 👈 Decimal handled automatically

                return Response({
                    "success": True,
                    "message": "Billing updated successfully",
                    "data": {
                        "consultation_fee": billing.consultation_fee,
                        "medicine_charges": billing.medicine_charges,
                        "test_charges": billing.test_charges,
                        "total_amount": billing.total_amount,
                    }
                }, status=status.HTTP_200_OK)

            return Response({
                "success": False,
                "errors": serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)

        except Exception as e:
            return error_response(errors=str(e))




    def delete(self, request, consultation_id):
        try:
            billing = get_object_or_404(
                Billing,
                consultation__id=consultation_id,
                is_active=True
            )

            billing.is_active = False
            billing.save()

            return Response({
                "success": True,
                "message": "Billing deleted successfully"
            }, status=status.HTTP_200_OK)
        
        except Exception as e:
            return error_response(errors=str(e))


class BillingFetchAPIView(APIView):
    permission_classes = [IsAdminOrReceptionistOrDoctor]

    def get(self, request, id=None):
        try:
            if id:
                billing = get_object_or_404(
                    Billing.objects.select_related("patient", "doctor"),
                    id=id,
                    is_active=True
                )
                serializer = BillingReadSerializer(billing)
            else:
                billings = Billing.objects.select_related(
                    "patient", "doctor"
                ).filter(is_active=True)
                # serializer = BillingReadSerializer(billings, many=True)

                search = request.query_params.get("search")

               
                if search:
                    billings = billings.filter(
                        Q(doctor__name__icontains=search)|
                        Q(patient__name__icontains=search)|
                        Q(status__icontains=search)|
                        Q(total_amount__icontains=search) )

                billings = billings.order_by("-id")

                return paginate_queryset(request, billings, BillingReadSerializer)



            return Response({
                "success": True,
                "data": serializer.data
            }, status=status.HTTP_200_OK)

        except Exception as e:
            return error_response(errors=str(e))


class AdminDashboardStatsAPIView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        try:
            return Response({
                "success": True,
                "data": {
                    "users": User.objects.count(),
                    "patients": PatientProfile.objects.filter(is_active=True).count(),
                    "appointments": Appointment.objects.filter(is_active=True).count(),
                    "pending_bills": Billing.objects.filter(
                        status="PENDING",
                        is_active=True
                    ).count()
                }
            })

        except Exception as e:
            return error_response(errors=str(e))


class ReceptionistDashboardAPIView(APIView):
    permission_classes = [IsReceptionistOnly]

    def get(self, request):
        try:
            today = timezone.now().date()

            return Response({
                "success": True,
                "data": {
                    "patients": PatientProfile.objects.filter(is_active=True).count(),
                    "appointments": Appointment.objects.filter(is_active=True).count(),
                    "today_appointments": Appointment.objects.filter(
                        appointment_date=today,
                        is_active=True
                    ).count(),
                    "pending_bills": Billing.objects.filter(
                        status="PENDING",
                        is_active=True
                    ).count(),
                }
            }, status=status.HTTP_200_OK)

        except Exception as e:
            return error_response(errors=str(e))






class PatientPrescriptionsAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            patient = PatientProfile.objects.get(user=request.user)

            search = request.query_params.get('search')

            prescriptions = (
                Prescription.objects
                .filter(
                    consultation__appointment__patient=patient,
                    is_active=True
                )
                .select_related(
                    'consultation',
                    'consultation__appointment__doctor'
                )
                .prefetch_related('items')
                .order_by('-created_at')
            )

            if search:
                prescriptions = prescriptions.filter(
                    Q(appointment_date__icontains=search) |
                    Q(doctor__name__icontains=search) |
                    Q(doctor__specializtion__icontains=search) )

            prescriptions = prescriptions.order_by('-id')
            


            data = []

            for prescription in prescriptions:
                consultation = prescription.consultation
                appointment = consultation.appointment
                doctor = appointment.doctor

                items = []
                for item in prescription.items.all():
                    items.append({
                        "medicine": item.medicine_variant.medicine.name
                        if item.medicine_variant else None,
                        "dosage": item.medicine_variant.dosage
                        if item.medicine_variant else None,
                        "test": item.medical_test.name
                        if item.medical_test else None,
                        "duration": item.duration,
                        "instructions": item.instructions
                    })

                data.append({
                    "prescription_id": prescription.id,
                    "doctor_name": doctor.name,
                    "doctor_specialization": doctor.specialization,
                    "consultation_date": appointment.appointment_date,
                    "diagnosis": consultation.diagnosis,
                    "advice": prescription.advice,
                    "items": items
                })

            return Response({
                "success": True,
                "prescriptions": data
            })

        except PatientProfile.DoesNotExist:
            return Response({
                "success": False,
                "message": "Patient profile not found"
            }, status=404)

        except Exception as e:
            return error_response(errors=str(e))

class PatientAppointmentsAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            # get logged-in patient profile
            patient = PatientProfile.objects.get(user=request.user)

            search = request.query_params.get('search')

            appointments = (
                Appointment.objects
                .filter(patient=patient, is_active=True)
                .order_by('-appointment_date', '-appointment_time')
            )

            

            if search:
                appointments = appointments.filter(
                    Q(appointment_date__icontains=search) |
                    Q(doctor__name__icontains=search)

                )

            appointments = appointments.order_by('-id')
            


            data = []
            for appt in appointments:
                data.append({
                    "appointment_id": appt.id,
                    "date": appt.appointment_date,
                    "time": appt.appointment_time,
                    "status": appt.status,
                    "doctor_name": appt.doctor.name,
                    "doctor_specialization": appt.doctor.specialization,
                    "department": appt.doctor.department.name if appt.doctor.department else None,
                    "has_consultation": hasattr(appt, 'consultation')
                })

        

            return Response({
                "success": True,
                "appointments": data
            })

        except PatientProfile.DoesNotExist:
            return Response({
                "success": False,
                "message": "Patient profile not found"
            }, status=404)

        except Exception as e:
            return error_response(errors=str(e))




# class PatientAppointmentsAPIView(APIView):
#     permission_classes = [IsAuthenticated]

#     def get(self, request):
#         try:
#             # Ensure logged-in user is patient
#             if request.user.role != "PATIENT":
#                 return Response({
        #             "success": False,
        #             "message": "Only patients can view appointments"
        #         }, status=403)

        #     patient = request.user.patient_profile

        #     appointments = (
        #         Appointment.objects
        #         .filter(patient=patient, is_active=True)
        #         .select_related("doctor", "doctor__department")
        #         .order_by("-appointment_date", "-appointment_time")
        #     )

        #     data = []
        #     for appt in appointments:
        #         data.append({
        #             "appointment_id": appt.id,
        #             "date": appt.appointment_date.strftime("%d-%m-%Y"),
        #             "time": appt.appointment_time.strftime("%H:%M"),
        #             "status": appt.status,
        #             "doctor_name": appt.doctor.name,
        #             "doctor_specialization": appt.doctor.specialization,
        #             "department": appt.doctor.department.name if appt.doctor.department else None,
        #             "has_consultation": hasattr(appt, "consultation"),
        #         })

        #     return Response({
        #         "success": True,
        #         "appointments": data
        #     })

        # except PatientProfile.DoesNotExist:
        #     return Response({
        #         "success": False,
        #         "message": "Patient profile not found"
        #     }, status=404)



class PatientDashboardAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            user = request.user

            if user.role != "PATIENT":
                return Response({"error": "Unauthorized"}, status=403)

            patient = PatientProfile.objects.get(user=user)

            total_appointments = Appointment.objects.filter(
                patient=patient,
                is_active=True
            ).count()

            upcoming_appointments = Appointment.objects.filter(
                patient=patient,
                appointment_date__gte=now().date(),
                is_active=True
            ).count()

            completed_consultations = Consultation.objects.filter(
                appointment__patient=patient,
                is_active=True
            ).count()

            prescriptions_count = Prescription.objects.filter(
                consultation__appointment__patient=patient,
                is_active=True
            ).count()

            return Response({
                "total_appointments": total_appointments,
                "upcoming_appointments": upcoming_appointments,
                "completed_consultations": completed_consultations,
                "prescriptions_received": prescriptions_count,
            })

        except Exception as e:
            return error_response(errors=str(e))






class DoctorAppointmentsAPIView(APIView):
    permission_classes = [IsDoctorOnly]

    def get(self, request):
        try:
            doctor = request.user.doctor_profile  # 🔑 IMPORTANT

            appointments = Appointment.objects.filter(
                doctor=doctor,
                is_active=True
            ).order_by("-appointment_date", "-appointment_time")

            serializer = AppointmentSerializer(appointments, many=True)

            return Response({
                "success": True,
                "data": serializer.data
            })

        except Exception as e:
            return error_response(errors=str(e))


# class StartConsultationAPIView(APIView):
#     permission_classes = [IsDoctorOnly]

#     def post(self, request, appointment_id):
#         try:
#             doctor = request.user.doctor_profile

#             appointment = get_object_or_404(
#                 Appointment,
#                 id=appointment_id,
#                 doctor=doctor,
#                 is_active=True
#             )

#             if hasattr(appointment, 'consultation'):
#                 return Response({
#                     "success": False,
#                     "message": "Consultation already exists"
#                 }, status=400)

#             consultation = Consultation.objects.create(
#                 appointment=appointment,
#                 symptoms=request.data.get("symptoms"),
#                 diagnosis=request.data.get("diagnosis"),
#                 notes=request.data.get("notes")
#             )

#             return Response({
#                 "success": True,
#                 "consultation_id": consultation.id
#             })

#         except Exception as e:
#             return error_response(errors=str(e))




class DoctorConsultedAppointmentsAPIView(APIView):
    permission_classes = [IsDoctorOnly]

    def get(self, request):
        try:
            doctor = DoctorProfile.objects.get(user=request.user)

            appointments = Appointment.objects.filter(
                doctor=doctor,
                is_active=True,
                consultation__isnull=False
            ).select_related(
                "patient", "doctor"
            ).order_by("-appointment_date","-appointment_time")


            # serializer = AppointmentSerializer(appointments, many=True)

            search = request.query_params.get("search")

               
            if search:
                appointments = appointments.filter(
                    Q(appointment_date__icontains=search) |
                    Q(patient__name__icontains=search) )

            appointments = appointments.order_by("-id")

            return paginate_queryset(request, appointments, AppointmentSerializer)

            return Response({
                "success": True,
                "count": appointments.count(),
                "data": serializer.data
            }, status=status.HTTP_200_OK)

        except DoctorProfile.DoesNotExist:
            return Response({
                "success": False,
                "message": "Doctor not found for this user"
            }, status=status.HTTP_404_NOT_FOUND)




class DoctorPendingAppointmentsAPIView(APIView):
    permission_classes = [IsDoctorOnly]

    def get(self, request):
        try:
            # Get the doctor object linked to the logged-in user
            doctor = DoctorProfile.objects.get(user=request.user)

            # Fetch appointments for this doctor where consultation does NOT exist
            # appointments = Appointment.objects.filter(
            #     doctor=doctor,
            #     is_active=True,
            #     consultation__isnull=True
            # ).select_related("patient", "doctor")
            today = timezone.localdate()

            appointments = Appointment.objects.filter(
                doctor=doctor,
                is_active=True,
                consultation__isnull=True,
                appointment_date=today
            ).select_related("patient", "doctor")

            search = request.query_params.get("search")

               
            if search:
                appointments = appointments.filter(
                    Q(patient__name__icontains=search) )

            appointments = appointments.order_by("-id")

            return paginate_queryset(request, appointments, AppointmentSerializer)

            return Response({
                "success": True,
                "count": appointments.count(),
                "data": serializer.data
            }, status=status.HTTP_200_OK)

        except DoctorProfile.DoesNotExist:
            return Response({
                "success": False,
                "message": "Doctor not found"
            }, status=status.HTTP_404_NOT_FOUND)

        except Exception as e:
            return Response({
                "success": False,
                "message": "Something went wrong",
                "errors": str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)






class DoctorDashboardStatsAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            doctor = get_object_or_404(
                DoctorProfile,
                user=request.user
            )

            today = date.today()

            total_appointments = Appointment.objects.filter(
                doctor=doctor,
                is_active=True
            ).count()

            todays_appointments = Appointment.objects.filter(
                doctor=doctor,
                appointment_date=today,
                is_active=True
            ).count()

            consulted_appointments = Appointment.objects.filter(
                doctor=doctor,
                status="COMPLETED",
                is_active=True
            ).count()

            todays_pending = Appointment.objects.filter(
                doctor=doctor,
                appointment_date=today,
                status__in=["PENDING", "CONFIRMED"],
                is_active=True
            ).count()

            return Response({
                "success": True,
                "data": {
                    "total_appointments": total_appointments,
                    "todays_appointments": todays_appointments,
                    "consulted_appointments": consulted_appointments,
                    "todays_pending": todays_pending
                }
            })

        except Exception as e:
            return error_response(errors=str(e))



class PatientAppointmentsHistoryAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, patient_id):
        try:
            appointments = Appointment.objects.filter(
                patient_id=patient_id
            ).select_related("doctor", "doctor__user")

            serializer = AppointmentSerializer(
                appointments, many=True
            )

            return Response({
                "success": True,
                "data": serializer.data
            })
        
        except Exception as e:
            return Response({
                "success": False,
                "message": "Failed to fetch patient appointments"
            }, status=400)
