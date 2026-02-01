from rest_framework import serializers
from django.contrib.auth import authenticate
from django.utils import timezone
from datetime import timedelta
from .models import *
from decimal import Decimal
from .utils import calculate_prescription_charges



class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id','email','role','is_active']


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['email','password','role']

    def create(self, validated_data):
        password = validated_data.pop("password")

        user = User.objects.create_user(
            email=validated_data["email"],
            password=password,
            role=validated_data["role"]
        )

        return user 





class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'
        read_only_fields = ['is_active','slug']


class DoctorProfileSerializer(serializers.ModelSerializer):
    # user_id = serializers.IntegerField(write_only=True)
    user = UserSerializer(read_only=True)

    class Meta:
        model = DoctorProfile
        fields = [
            "id",
            "user",
            "name",
            "user_id",
            "department",
            "dob",
            "specialization",
            "qualification",
            "experience_years",
            "phone",
            "address",
            "photo",
            "is_available",
            "slug",
            "consultation_fee",
        ]
        read_only_fields = ["slug"]

    # def create(self, validated_data):
    #     user_id = validated_data.pop("user_id")

    #     user = User.objects.get(id=user_id)

    #     #  critical check
    #     if DoctorProfile.objects.filter(user=user).exists():
    #         raise serializers.ValidationError(
    #             {"user": "Doctor profile already exists for this user"}
    #         )

    #     if user.role != "DOCTOR":
    #         raise serializers.ValidationError(
    #             {"user": "User is not a doctor"}
    #         )

    #     return DoctorProfile.objects.create(user=user, **validated_data)



class PatientProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = PatientProfile
        fields = '__all__'


class ReceptionistProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = ReceptionistProfile
        fields = '__all__'


class DoctorAvailabilitySerializer(serializers.ModelSerializer):
    doctor_name = serializers.CharField(
        source="doctor.name", read_only=True
    )
    class Meta:
        model = DoctorAvailability
        fields = '__all__'

    def validate(self, data):
        if data['start_time'] >= data['end_time']:
            raise serializers.ValidationError("Start time must be before end time")
        return data


class AppointmentSerializer(serializers.ModelSerializer):
    doctor_name = serializers.CharField(
        source="doctor.name", read_only=True
    )
    patient_name = serializers.CharField(
        source="patient.name", read_only=True
    )
    consultation_id = serializers.IntegerField(
        source="consultation.id",
        read_only=True
    )

    class Meta:
        model = Appointment
        fields = [
            "id",
            "consultation_id",
            "patient",
            "patient_name",
            "doctor",
            "doctor_name",
            "appointment_date",
            "appointment_time",
            "status",
            "notes",
            "is_active",
        ]

    def validate(self, data):
        doctor = data['doctor']
        date = data['appointment_date']
        time = data['appointment_time']
        day = date.strftime('%a').upper()[:3]

        available = DoctorAvailability.objects.filter(
            doctor=doctor,
            day=day,
            start_time__lte=time,
            end_time__gt=time,
            is_active=True
        ).exists()

        if not available:
            raise serializers.ValidationError("Doctor not available for selected slot")

        if Appointment.objects.filter(
            doctor=doctor,
            appointment_date=date,
            appointment_time=time
        ).exists():
            raise serializers.ValidationError("This slot is already booked")

        return data

class PatientBasicSerializer(serializers.ModelSerializer):
    class Meta:
        model = PatientProfile
        fields = [
            "id",
            "name",
            "dob",
            "age",
            "phone",
            "gender",
        ]

class ConsultationSerializer(serializers.ModelSerializer):

    patient = PatientBasicSerializer(source="appointment.patient", read_only=True)
    class Meta:
        model = Consultation
        fields = '__all__'
        read_only_fields = ['appointment']
        
class MedicineVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicineVariant
        fields = [
            "id",
            "dosage",
            "price",
        ]


class MedicineSerializer(serializers.ModelSerializer):
    variants = MedicineVariantSerializer(many=True, read_only=True)

    class Meta:
        model = Medicine
        fields = '__all__'

    # def create(self, validated_data):
    #     variants_data = validated_data.pop('variants', [])

    #     medicine = Medicine.objects.create(**validated_data)

    #     for variant in variants_data:
    #         variant.pop('medicine', None)   # 👈 THIS IS THE KEY LINE
    #         MedicineVariant.objects.create(
    #             medicine=medicine,
    #             **variant
    #         )

    #     return medicine
    
    

class MedicalTestSerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicalTest
        fields = '__all__'
        read_only_fields = ['is_active']


# class PrescriptionItemSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = PrescriptionItem
#         exclude = ('prescription',)

#     def validate(self, data):
#         if not data.get('medicine_variant') and not data.get('medical_test'):
#             raise serializers.ValidationError(
#                 "Either medicine_variant or medical_test is required"
#             )
#         return data

# class PrescriptionSerializer(serializers.ModelSerializer):
#     items = PrescriptionItemSerializer(many=True)

#     # medicine_name = serializers.CharField(
#     #     source="medicine_variant.medicine.name",
#     #     read_only=True
#     # )
#     # variant_name = serializers.CharField(
#     #     source="medicine_variant.name",
#     #     read_only=True
#     # )
#     # medical_test_name = serializers.CharField(
#     #     source="medical_test.name",
#     #     read_only=True
#     # )

#     # medicine_name = serializers.CharField(
#     #     source="medicine_variant.medicine.name",
#     #     read_only=True
#     # )
#     # variant_dosage = serializers.CharField(
#     #     source="medicine_variant.dosage",
#     #     read_only=True
#     # )
#     # variant_price = serializers.DecimalField(
#     #     source="medicine_variant.price",
#     #     max_digits=10,
#     #     decimal_places=2,
#     #     read_only=True
#     # )
#     # medical_test_name = serializers.CharField(
#     #     source="medical_test.name",
#     #     read_only=True
#     # )

#     class Meta:
#         model = Prescription
#         # fields = ['id', 'medicine_variant', 'medical_test', 'medicine_name','variant_dosage', 'variant_price', 'variant_name', 'medical_test_name',
#         # 'duration', 'instructions', 'created_at', 'updated_at']
#         exclude = ('consultation',)

#     def create(self, validated_data):
#         items_data = validated_data.pop('items')

#         prescription = Prescription.objects.create(**validated_data)

#         for item in items_data:
#             PrescriptionItem.objects.create(
#                 prescription=prescription,
#                 **item
#             )

#         return prescription

#     def update(self, instance, validated_data):
#         items_data = validated_data.pop('items', None)

#         for attr, value in validated_data.items():
#             setattr(instance, attr, value)
#         instance.save()

#         if items_data is not None:
#             instance.items.all().delete()
#             for item in items_data:
#                 PrescriptionItem.objects.create(
#                     prescription=instance,
#                     **item
#                 )

#         return instance


class PrescriptionItemSerializer(serializers.ModelSerializer):

    medicine_name = serializers.CharField(
        source="medicine_variant.medicine.name",
        read_only=True
    )
    variant_dosage = serializers.CharField(
        source="medicine_variant.dosage",
        read_only=True
    )
    variant_price = serializers.DecimalField(
        source="medicine_variant.price",
        max_digits=10,
        decimal_places=2,
        read_only=True
    )

    medical_test_name = serializers.SerializerMethodField()

    class Meta:
        model = PrescriptionItem
        fields = [
            "id",
            "medicine_variant",
            "medicine_name",
            "variant_dosage",
            "variant_price",
            "medical_test",
            "medical_test_name",
            "duration",
            "instructions",
            "created_at",
            "updated_at",
        ]

    def get_medical_test_name(self, obj):
        return obj.medical_test.name if obj.medical_test else None
class PrescriptionSerializer(serializers.ModelSerializer):
    items = PrescriptionItemSerializer(many=True)

    class Meta:
        model = Prescription
        fields = [
            "id",
            "items",
            "advice",
            "created_at",
            "updated_at",
            "is_active",
        ]

    def create(self, validated_data):
        items_data = validated_data.pop("items", [])
        prescription = Prescription.objects.create(**validated_data)

        for item in items_data:
            PrescriptionItem.objects.create(
                prescription=prescription,
                **item
            )
        return prescription

    # def update(self, instance, validated_data):
    #     items_data = validated_data.pop("items", None)

    #     # update prescription fields
    #     for attr, value in validated_data.items():
    #         setattr(instance, attr, value)
    #     instance.save()

    #     if items_data is not None:
    #         instance.items.all().delete()
    #         for item in items_data:
    #             PrescriptionItem.objects.create(
    #                 prescription=instance,
    #                 **item
    #             )

    #     return instance

   
    def update(self, instance, validated_data):
        items_data = validated_data.pop("items", None)

        # update prescription fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if items_data is not None:
            instance.items.all().delete()
            for item in items_data:
                PrescriptionItem.objects.create(
                    prescription=instance,
                    **item
                )

        # 🔥 AUTO-UPDATE BILLING IF EXISTS
        if hasattr(instance.consultation, "billing"):
            billing = instance.consultation.billing

            medicine_charges, test_charges = calculate_prescription_charges(
                instance
            )

            billing.medicine_charges = medicine_charges
            billing.test_charges = test_charges

            billing.total_amount = (
                billing.consultation_fee +
                medicine_charges +
                test_charges
            )

            billing.save()

        return instance



        
class BillingSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(
        source="patient.name", read_only=True
    )
    doctor_name = serializers.CharField(
        source="doctor.name", read_only=True
    )
    consultation_id = serializers.IntegerField(
        source="consultation.id", read_only=True
    )
    class Meta:
        model = Billing
        fields = ['consultation_fee',"consultation_id","status","doctor_name","patient_name",]
        read_only_fields = [
        "id","patient","doctor","medicine_charges",
        "test_charges","total_amount","created_at",
         ]


class BillingReadSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(
        source="patient.name", read_only=True
    )
    doctor_name = serializers.CharField(
        source="doctor.name", read_only=True
    )
    consultation_id = serializers.IntegerField(
        source="consultation.id", read_only=True
    )
    
    class Meta:
        model = Billing
        fields = ['consultation_fee',"consultation_id","doctor_name","patient_name",
        "id","patient","doctor","medicine_charges",
        "test_charges","total_amount","status","created_at",
        ]







# class ConsultationSerializer(serializers.ModelSerializer):
#     patient = serializers.SerializerMethodField()
#     doctor = serializers.SerializerMethodField()

#     class Meta:
#         model = Consultation
#         fields = [
#             "id",
#             "patient",
#             "doctor",
#             "created_at",
#             "status",
#             "is_active",
#         ]
#         resd_only_fields = ["appointment",]

#     def get_patient(self, obj):
#         patient = obj.appointment.patient
#         return PatientBasicSerializer(patient).data

#     def get_doctor(self, obj):
#         doctor = obj.appointment.doctor
#         return {
#             "id": doctor.id,
#             "name": doctor.name,
#             "department": doctor.department.name if doctor.department else None
#         }
