
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password, check_password
from django.core.mail import send_mail
from django.conf import settings
from django.utils import timezone
from django.db import transaction
from .models import PasswordResetOTP, UserProfile
from .models import Student
from .serializers import StudentSerializer
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from django.shortcuts import get_object_or_404
import secrets
from datetime import timedelta

from .models import PasswordResetOTP

from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes
)

from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes



# ---------------- REGISTER ----------------


@api_view(['POST'])
@authentication_classes([])
@permission_classes([AllowAny])
def register(request):

    username = request.data.get('username', '').strip()
    email = request.data.get('email', '').strip()
    password = request.data.get('password', '')
    confirm_password = request.data.get('confirm_password', '')

    if not username or not email or not password or not confirm_password:
        return Response(
            {'message': 'All fields are required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if len(password) < 8:
        return Response(
            {'message': 'Password must contain at least 8 characters'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if password != confirm_password:
        return Response(
            {'message': 'Passwords do not match'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(username=username).exists():
        return Response(
            {'message': 'Username already exists'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(email__iexact=email).exists():
        return Response(
            {'message': 'Email already exists'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        with transaction.atomic():

            user = User.objects.create_user(
                username=username,
                email=email,
                password=password
            )

            UserProfile.objects.create(
                user=user,
                role='teacher'
            )

        return Response(
            {
                'success': True,
                'message': 'Registration successful! You can now log in.'
            },
            status=status.HTTP_201_CREATED
        )

    except Exception as e:
        print("REGISTRATION ERROR:", repr(e))

        return Response(
            {'message': 'Registration failed. Please try again.'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
# ----------------- LOGIN ----------------

@api_view(['POST'])
@authentication_classes([])
@permission_classes([AllowAny])
def login(request):

    email = request.data.get('email', '').strip()
    password = request.data.get('password', '')
    selected_role = request.data.get('role', '').strip().lower()

    if not email or not password or not selected_role:
        return Response(
            {'message': 'All fields are required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        user = User.objects.get(email__iexact=email)
    except User.DoesNotExist:
        return Response(
            {'message': 'Invalid email or password'},
            status=status.HTTP_401_UNAUTHORIZED
        )

    if not user.check_password(password):
        return Response(
            {'message': 'Invalid email or password'},
            status=status.HTTP_401_UNAUTHORIZED
        )

    try:
        profile = UserProfile.objects.get(user=user)
    except UserProfile.DoesNotExist:
        return Response(
            {'message': 'User profile not found'},
            status=status.HTTP_403_FORBIDDEN
        )

    # Check actual database role
    actual_role = profile.role.lower()

    if selected_role != actual_role:
        return Response(
            {'success': False,
             'message': 'You are not authorized to access this dashboard.'},
            status=status.HTTP_403_FORBIDDEN
        )

    refresh = RefreshToken.for_user(user)

    return Response({
        'success': True,
        'message': 'Login successful',
        'access': str(refresh.access_token),
        'refresh': str(refresh),
        'username': user.username,
        'email': user.email,
        'role': actual_role
    }, status=status.HTTP_200_OK)



# ----------------- SEND OTP ----------------
@api_view(['POST'])
@authentication_classes([])
@permission_classes([AllowAny])
def send_otp(request):

    email = request.data.get('email', '').strip()

    if not email:
        return Response(
            {'message': 'Please enter email'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        user = User.objects.get(email__iexact=email)

    except User.DoesNotExist:
        return Response(
            {'message': 'Email is not registered. Please sign up.'},
            status=status.HTTP_404_NOT_FOUND
        )

    # Generate six-digit OTP
    otp = str(secrets.randbelow(900000) + 100000)

    # Remove previous OTP records
    PasswordResetOTP.objects.filter(user=user).delete()

    # Save new hashed OTP
    PasswordResetOTP.objects.create(
        user=user,
        otp_hash=make_password(otp),
        expires_at=timezone.now() + timedelta(minutes=5)
    )

    try:
        send_mail(
            subject='Education Survey - Password Reset OTP',
            message=(
                f'Your password reset OTP is {otp}. '
                'It expires in 5 minutes.'
            ),
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[user.email],
            fail_silently=False,
        )

        return Response(
            {'message': 'OTP sent successfully! Check your email.'},
            status=status.HTTP_200_OK
        )

    except Exception as e:

        print("EMAIL ERROR:", repr(e))

        PasswordResetOTP.objects.filter(user=user).delete()

        return Response(
            {'message': 'Unable to send OTP. Check Django email configuration.'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


# ---------------- VERIFY OTP ----------------

@api_view(['POST'])
@authentication_classes([])
@permission_classes([AllowAny])
def verify_otp(request):

    email = request.data.get('email', '').strip()
    otp = request.data.get('otp', '').strip()

    if not email or not otp:
        return Response(
            {'message': 'Email and OTP are required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        user = User.objects.get(email__iexact=email)
        otp_record = PasswordResetOTP.objects.get(user=user)

    except (User.DoesNotExist, PasswordResetOTP.DoesNotExist):
        return Response(
            {'message': 'Invalid OTP request'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if otp_record.expires_at <= timezone.now():
        otp_record.delete()

        return Response(
            {'message': 'OTP expired. Please request a new OTP.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if otp_record.is_verified:
        return Response(
            {'message': 'OTP already verified'},
            status=status.HTTP_200_OK
        )

    if otp_record.attempts >= 5:
        otp_record.delete()

        return Response(
            {'message': 'Too many attempts. Please request a new OTP.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    otp_record.attempts += 1

    if not check_password(otp, otp_record.otp_hash):

        otp_record.save(update_fields=['attempts'])

        return Response(
            {'message': 'Invalid OTP. Please try again.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    otp_record.is_verified = True

    otp_record.save(
        update_fields=['attempts', 'is_verified']
    )

    return Response(
        {'message': 'OTP verified successfully!'},
        status=status.HTTP_200_OK
    )


# ---------------- RESET PASSWORD ----------------

@api_view(['POST'])
@authentication_classes([])
@permission_classes([AllowAny])
def reset_password(request):

    email = request.data.get('email', '').strip()
    otp = request.data.get('otp', '').strip()
    password = request.data.get('password', '')

    if not email or not otp or not password:
        return Response(
            {'message': 'All fields are required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if len(password) < 8:
        return Response(
            {'message': 'Password must contain at least 8 characters'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        user = User.objects.get(email__iexact=email)
        otp_record = PasswordResetOTP.objects.get(user=user)

    except (User.DoesNotExist, PasswordResetOTP.DoesNotExist):
        return Response(
            {'message': 'Invalid password reset request'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if otp_record.expires_at <= timezone.now():
        otp_record.delete()

        return Response(
            {'message': 'OTP expired. Please request a new OTP.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not otp_record.is_verified:
        return Response(
            {'message': 'Please verify your OTP first.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not check_password(otp, otp_record.otp_hash):
        return Response(
            {'message': 'Invalid OTP'},
            status=status.HTTP_400_BAD_REQUEST
        )

    with transaction.atomic():

        user.set_password(password)
        user.save()

        otp_record.delete()

    return Response(
        {'message': 'Password reset successful!'},
        status=status.HTTP_200_OK
    )
@api_view(['POST', 'GET'])
@permission_classes([IsAuthenticated])
def student_list(request):

    if request.method == 'POST':

        serializer = StudentSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(teacher=request.user)

            return Response(
                {
                    'message': 'Student details saved successfully!',
                    'data': serializer.data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    if request.method == 'GET':

        # Admin can view all students
        if request.user.profile.role == 'admin':
            students = Student.objects.all()

        # Teacher can view only their own students
        else:
            students = Student.objects.filter(
                teacher=request.user
            )

        serializer = StudentSerializer(students, many=True)

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

# ---------------- EDIT AND DELETE STUDENT ----------------

@api_view(['GET', 'PUT', 'PATCH', 'DELETE'])
@permission_classes([IsAuthenticated])
def student_detail(request, pk):

    # Check logged-in user's role
    if request.user.profile.role == 'admin':
        students = Student.objects.all()
    else:
        students = Student.objects.filter(teacher=request.user)

    # Find student within authorized records
    student = get_object_or_404(students, id=pk)

    # GET student details
    if request.method == 'GET':
        serializer = StudentSerializer(student)
        return Response(serializer.data)

    # EDIT student details
    elif request.method in ['PUT', 'PATCH']:

        serializer = StudentSerializer(
            student,
            data=request.data,
            partial=(request.method == 'PATCH')
        )

        if serializer.is_valid():
            serializer.save()

            return Response({
                'message': 'Student details updated successfully!',
                'data': serializer.data
            })

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # DELETE student details
    elif request.method == 'DELETE':

        student.delete()

        return Response({
            'message': 'Student deleted successfully!'
        }, status=status.HTTP_200_OK)
