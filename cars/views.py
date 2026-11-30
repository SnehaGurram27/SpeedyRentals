
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAdminUser
from django.db.models import Q
from drf_spectacular.utils import extend_schema, extend_schema_view

from .models import Car
from .serializers import CarSerializer


# Car Search and Filtering API
@extend_schema(
    tags=['Cars'],
    summary='List and filter cars',
    description=(
        'Retrieve all cars. Supports searching by car name or brand '
        'and filtering by fuel type, transmission, minimum price, '
        'maximum price and availability.'
    )
)
class CarListAPIView(generics.ListAPIView):

    serializer_class = CarSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):

        queryset = Car.objects.all()

        # Search by car name or brand
        search = self.request.query_params.get('search')

        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) |
                Q(brand__icontains=search)
            )

        # Filter by fuel type
        fuel_type = self.request.query_params.get('fuel_type')

        if fuel_type:
            queryset = queryset.filter(
                fuel_type__iexact=fuel_type
            )

        # Filter by transmission
        transmission = self.request.query_params.get('transmission')

        if transmission:
            queryset = queryset.filter(
                transmission__iexact=transmission
            )

        # Filter by minimum price
        min_price = self.request.query_params.get('min_price')

        if min_price:
            queryset = queryset.filter(
                price_per_day__gte=min_price
            )

        # Filter by maximum price
        max_price = self.request.query_params.get('max_price')

        if max_price:
            queryset = queryset.filter(
                price_per_day__lte=max_price
            )

        # Filter by availability
        is_available = self.request.query_params.get('is_available')

        if is_available:
            queryset = queryset.filter(
                is_available=is_available.lower() == 'true'
            )

        return queryset


# Car Detail API
@extend_schema(
    tags=['Cars'],
    summary='Retrieve car details',
    description='Retrieve the details of a specific car using its ID.'
)
class CarDetailAPIView(generics.RetrieveAPIView):

    queryset = Car.objects.all()
    serializer_class = CarSerializer
    permission_classes = [AllowAny]


# Create Car API (Admin Only)
@extend_schema(
    tags=['Car Management'],
    summary='Create a car',
    description='Allow administrators to add a new car to the system.'
)
class CarCreateAPIView(generics.CreateAPIView):

    queryset = Car.objects.all()
    serializer_class = CarSerializer
    permission_classes = [IsAdminUser]


# Car Update API (Admin Only)
@extend_schema_view(
    put=extend_schema(
        tags=['Car Management'],
        summary='Update car details',
        description='Allow administrators to update all details of a car.'
    ),
    patch=extend_schema(
        tags=['Car Management'],
        summary='Partially update car details',
        description='Allow administrators to update selected car fields.'
    )
)
class CarUpdateAPIView(generics.UpdateAPIView):

    queryset = Car.objects.all()
    serializer_class = CarSerializer
    permission_classes = [IsAdminUser]


# Car Delete API (Admin Only)
@extend_schema(
    tags=['Car Management'],
    summary='Delete a car',
    description='Allow administrators to delete a car using its ID.'
)
class CarDeleteAPIView(generics.DestroyAPIView):

    queryset = Car.objects.all()
    serializer_class = CarSerializer
    permission_classes = [IsAdminUser]
