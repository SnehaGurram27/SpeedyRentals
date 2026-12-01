
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework import status
from rest_framework.response import Response

from drf_spectacular.utils import extend_schema

from .models import Profile
from .serializers import ProfileSerializer, RegisterSerializer


# Customer Registration API
@extend_schema(
    tags=['Customer Account'],
    summary='Register a new customer',
    description='Create a new customer account using username, email and password.'
)
class RegisterAPIView(generics.CreateAPIView):

    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


# Customer Profile API
@extend_schema(
    tags=['Customer Account'],
    summary='View and update customer profile',
    description=(
        'Retrieve or update the authenticated customer profile. '
        'Customers can manage their phone number and address.'
    )
)
class ProfileAPIView(generics.RetrieveUpdateAPIView):

    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        profile, created = Profile.objects.get_or_create(
            user=self.request.user
        )
        return profile

