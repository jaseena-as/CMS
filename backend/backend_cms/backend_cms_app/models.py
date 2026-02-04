from django.db import models
from django.conf import settings
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin, BaseUserManager
from datetime import date
from django.utils import timezone
from django.utils.text import slugify
from django.db.models import Q

# -------------------- USER --------------------

class UserManager(BaseUserManager):
    def create_user(self, email, password=None, role=None):
        if not email: 
            raise ValueError("Email required")
        user = self.model(email=self.normalize_email(email), role=role)
        user.set_password(password); user.save(using=self._db)
        return user

    def create_superuser(self, email, password):
        user = self.create_user(email, password, role='ADMIN')
        user.is_staff = True; user.is_superuser = True; user.save()
        return user


class User(AbstractBaseUser, PermissionsMixin):
    ROLE_CHOICES = (('ADMIN','Admin'),('DOCTOR','Doctor'),
    ('RECEPTIONIST','Receptionist'),('PATIENT','Patient'))
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = UserManager()
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []

    def __str__(self):
        return f"{self.email} ({self.role})"

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['email'],
                condition=models.Q(is_active=True),
                name='unique_active_email'
            )
        ]


# -------------------- COMMON --------------------

class TimeStampModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        abstract = True


# -------------------- DEPARTMENT --------------------

class Department(TimeStampModel):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    slug = models.SlugField(unique=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)
    
    
    def __str__(self): 
        return self.name

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['name'],
                condition=models.Q(is_active=True),
                name='unique_active_dname'
            )
        ]





# -------------------- PROFILES --------------------

class DoctorProfile(TimeStampModel):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='doctor_profile')
    name = models.CharField(max_length=150, blank=True, null=True)
    department = models.ForeignKey(Department, on_delete=models.SET_NULL, null=True)
    dob = models.DateField(null=True, blank=True)
    specialization = models.CharField(max_length=100)
    qualification = models.CharField(max_length=150)
    experience_years = models.PositiveIntegerField(default=0)
    phone = models.CharField(max_length=15)
    address = models.TextField(blank=True)
    photo = models.ImageField(upload_to='doctors/', null=True, blank=True)
    is_available = models.BooleanField(default=True)
    slug = models.SlugField(unique=True, blank=True)  # <-- auto slug
    consultation_fee = models.PositiveIntegerField(default=300)
    

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(f"{self.user.email}-{self.specialization}")
        super().save(*args, **kwargs)
    
    def __str__(self):
        return f"Dr. {self.user.email}"


class PatientProfile(TimeStampModel):
    user = models.OneToOneField(User, on_delete=models.SET_NULL, null=True, related_name='patient_profile')
    name = models.CharField(max_length=150, blank=True, null=True)
    dob = models.DateField(null=True, blank=True)
    age = models.PositiveIntegerField(null=True, blank=True)
    gender = models.CharField(max_length=10, choices=(('Male','Male'),('Female','Female'),('Other','Other')))
    phone = models.CharField(max_length=15)
    address = models.TextField()
    photo = models.ImageField(upload_to='patients/', null=True, blank=True)
    blood_group = models.CharField(max_length=5, blank=True)
    emergency_contact = models.CharField(max_length=15, blank=True)
    slug = models.SlugField(unique=True, blank=True)
    is_active = models.BooleanField(default=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.user.email)
        
        if self.dob:
            today = date.today()
            self.age = today.year - self.dob.year - (
                (today.month, today.day) < (self.dob.month, self.dob.day)
            )
        super().save(*args, **kwargs)

    
        
    
    def __str__(self):
        return self.user.email


class ReceptionistProfile(TimeStampModel):
    user = models.OneToOneField(User, on_delete=models.SET_NULL, null=True, related_name='receptionist_profile')
    name = models.CharField(max_length=150, blank=True, null=True)
    dob = models.DateField(null=True, blank=True)
    phone = models.CharField(max_length=15)
    address = models.TextField(blank=True)
    photo = models.ImageField(upload_to='receptionists/', null=True, blank=True)
    shift = models.CharField(max_length=50, blank=True)
    is_active = models.BooleanField(default=True)
    
    def __str__(self):
        return self.user.email


# -------------------- APPOINTMENT --------------------

class Appointment(TimeStampModel):

    STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('CONFIRMED', 'Confirmed'),
        ('CANCELLED', 'Cancelled'),
        ('COMPLETED', 'Completed'),
    ]

    patient = models.ForeignKey(PatientProfile, on_delete=models.CASCADE)
    doctor = models.ForeignKey(DoctorProfile, on_delete=models.CASCADE)

    appointment_date = models.DateField()
    appointment_time = models.TimeField()   # ✅ NOT CharField

    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='CONFIRMED')
    notes = models.TextField(blank=True, null=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        unique_together = ('doctor','appointment_date','appointment_time')
    

    def __str__(self):
        return f"{self.patient} - {self.doctor} ({self.appointment_date} {self.appointment_time})"



# -------------------- CONSULTATION --------------------

class Consultation(TimeStampModel):
    appointment = models.OneToOneField(Appointment, on_delete=models.CASCADE, related_name='consultation')
    symptoms = models.TextField()
    diagnosis = models.TextField()
    notes = models.TextField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    
    def __str__(self):
        return f"Consultation {self.appointment.id}"


# -------------------- MEDICINE --------------------

class Medicine(TimeStampModel):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    
    def __str__(self):
        return self.name
    
    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['name'],
                condition=models.Q(is_active=True),
                name='unique_active_mname'
            )
        ]


class MedicineVariant(TimeStampModel):
    medicine = models.ForeignKey(Medicine, on_delete=models.CASCADE, related_name='variants')
    dosage = models.CharField(max_length=50)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    stock_quantity = models.PositiveIntegerField()

    class Meta:
        unique_together = ('medicine','dosage')
    
    def __str__(self):
        return f"{self.medicine.name}-{self.dosage}"


# -------------------- TESTS --------------------

class MedicalTest(TimeStampModel):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    is_active = models.BooleanField(default=True)
    
    def __str__(self):
        return self.name

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['name'],
                condition=models.Q(is_active=True),
                name='unique_active_mtname'
            )
        ]


# -------------------- PRESCRIPTION --------------------

class Prescription(TimeStampModel):
    consultation = models.OneToOneField(Consultation, on_delete=models.CASCADE, related_name='prescription')
    advice = models.TextField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    
    def __str__(self):
        return f"Prescription {self.id}"


class PrescriptionItem(TimeStampModel):
    prescription = models.ForeignKey(Prescription, on_delete=models.CASCADE, related_name='items')
    medicine_variant = models.ForeignKey(MedicineVariant, on_delete=models.SET_NULL, null=True, blank=True)
    medical_test = models.ForeignKey(MedicalTest, on_delete=models.SET_NULL, null=True, blank=True)
    duration = models.CharField(max_length=50)
    instructions = models.CharField(max_length=255, blank=True, null=True)
    
    def __str__(self):
        return f"Item {self.id}"


# -------------------- BILLING --------------------

class Billing(TimeStampModel):
    STATUS_CHOICES = (('PENDING','Pending'),('PAID','Paid'))
    consultation = models.OneToOneField(Consultation, on_delete=models.CASCADE, related_name='billing')
    patient = models.ForeignKey(PatientProfile, on_delete=models.CASCADE)
    doctor = models.ForeignKey(DoctorProfile, on_delete=models.CASCADE)
    consultation_fee = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    medicine_charges = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    test_charges = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='PENDING')
    is_active = models.BooleanField(default=True)

    # def save(self, *args, **kwargs):
    #     self.total_amount = self.consultation_fee + self.medicine_charges + self.test_charges
    #     super().save(*args, **kwargs)

    def save(self, *args, **kwargs):
        if self.consultation and hasattr(self.consultation, "prescription"):
            from .utils import calculate_prescription_charges

            medicine, test = calculate_prescription_charges(
                self.consultation.prescription
            )

            self.medicine_charges = medicine
            self.test_charges = test

        self.total_amount = (
            self.consultation_fee +
            self.medicine_charges +
            self.test_charges
        )

        super().save(*args, **kwargs)

    def __str__(self):
        return f"Billing {self.id} - {self.status}"


# -------------------- OTP --------------------

class UserOTP(TimeStampModel):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    otp = models.CharField(max_length=6)
    is_verified = models.BooleanField(default=False)

    # def is_expired(self):
    #     return (timezone.now() - self.created_at).seconds > 5000  # 5 mins

#--------------Availability Slot--------------------

class DoctorAvailability(models.Model):
    
    DAYS_OF_WEEK = [
        ('SUN', 'Sunday'),
        ('MON', 'Monday'),
        ('TUE', 'Tuesday'),
        ('WED', 'Wednesday'),
        ('THU', 'Thursday'),
        ('FRI', 'Friday'),
        ('SAT', 'Saturday'),
    ]
    SHIFT_CHOICES = [
        ('MORNING', 'Morning'),
        ('EVENING', 'Evening'),
        ('NIGHT', 'Night'),
    ]
    doctor = models.ForeignKey(DoctorProfile, on_delete=models.CASCADE, related_name="availabilities")
    day = models.CharField(max_length=3, choices=DAYS_OF_WEEK)
    start_time = models.TimeField()
    end_time = models.TimeField()
    shift = models.CharField(max_length=20, choices=SHIFT_CHOICES, null=True, blank=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        unique_together = ('doctor', 'day', 'start_time', 'end_time')

    def __str__(self):
        return f"{self.doctor} - {self.day} ({self.start_time} - {self.end_time})"

