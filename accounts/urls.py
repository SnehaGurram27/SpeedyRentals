
from django.urls import path

from .views import ProfileAPIView, RegisterAPIView


urlpatterns = [
    path('register/', RegisterAPIView.as_view(), name='user-register'),
    path('profile/', ProfileAPIView.as_view(), name='user-profile'),
]
