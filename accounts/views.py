
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from drf_spectacular.utils import extend_schema

from .models import Profile
from .serializers import ProfileSerializer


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
