
from django.urls import path
from . import views
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [

    path('register/', views.register, name='register'),

    path('login/', views.login, name='login'),

    path('send-otp/', views.send_otp, name='send_otp'),

    path('verify-otp/', views.verify_otp, name='verify_otp'),

    path('reset-password/', views.reset_password, name='reset_password'),
    path('students/', views.student_list, name='student_list'),
    path( 'students/<int:pk>/', views.student_detail,name='student_detail'),  
   path('token/refresh/',TokenRefreshView.as_view(),name='token_refresh'),

]
