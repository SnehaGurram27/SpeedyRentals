
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.exceptions import ValidationError
from django.utils import timezone
from django.db import transaction
from decimal import Decimal

from .models import Booking
from .serializers import (
    BookingSerializer,
    BookingCancellationSerializer,
    AdminBookingStatusSerializer
)
from cars.models import Car

from drf_spectacular.utils import extend_schema, extend_schema_view


# Booking List and Create API (Customer)
@extend_schema_view(
    get=extend_schema(
        tags=['Customer Bookings'],
        summary='List customer bookings',
        description='Retrieve all bookings belonging to the authenticated customer.'
    ),
    post=extend_schema(
        tags=['Customer Bookings'],
        summary='Create a car booking',
        description=(
            'Create a booking by selecting a car and providing pickup '
            'and return dates. The user and total amount are assigned '
            'by the backend.'
        )
    )
)
class BookingListCreateAPIView(generics.ListCreateAPIView):

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    # Show only bookings belonging to the logged-in user
    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)

    # Create a new booking with simultaneous booking protection
    def perform_create(self, serializer):

        car = serializer.validated_data['car']
        pickup_date = serializer.validated_data['pickup_date']
        return_date = serializer.validated_data['return_date']

        # Start database transaction
        with transaction.atomic():

            # Lock the selected car row
            car = Car.objects.select_for_update().get(
                id=car.id
            )

            # Check pickup date
            if pickup_date < timezone.localdate():
                raise ValidationError(
                    "Pickup date cannot be in the past."
                )

            # Check return date
            if return_date <= pickup_date:
                raise ValidationError(
                    "Return date must be after pickup date."
                )

            # Check car availability
            if not car.is_available:
                raise ValidationError(
                    "This car is not available."
                )

            # Prevent duplicate booking requests by the same user
            duplicate_booking = Booking.objects.filter(
                user=self.request.user,
                car=car,
                pickup_date=pickup_date,
                return_date=return_date,
                status__in=['Pending', 'Confirmed']
            )

            if duplicate_booking.exists():
                raise ValidationError(
                    "You have already booked this car for these dates."
                )

            # Check overlapping bookings
            existing_bookings = Booking.objects.filter(
                car=car,
                status__in=['Pending', 'Confirmed'],
                pickup_date__lt=return_date,
                return_date__gt=pickup_date
            )

            if existing_bookings.exists():
                raise ValidationError(
                    "This car is already booked for the selected dates."
                )

            # Calculate rental amount
            rental_days = (return_date - pickup_date).days

            total_amount = Decimal(rental_days) * car.price_per_day

            # Save booking
            serializer.save(
                user=self.request.user,
                car=car,
                total_amount=total_amount,
                status='Pending'
            )


# Booking Detail and Cancellation API (Customer)
@extend_schema_view(
    get=extend_schema(
        tags=['Customer Bookings'],
        summary='Retrieve booking details',
        description='Retrieve details of a specific booking belonging to the authenticated customer.'
    ),
    patch=extend_schema(
        tags=['Customer Bookings'],
        summary='Cancel a booking',
        description='Cancel an eligible booking. Customers can cancel bookings with Pending or Confirmed status.'
    )
)
class BookingDetailAPIView(generics.RetrieveUpdateAPIView):

    # Allow only GET and PATCH methods
    http_method_names = ['get', 'patch', 'head', 'options']

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    # Users can access only their own bookings
    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)

    # Use cancellation serializer for PATCH requests
    def get_serializer_class(self):

        if self.request.method == 'PATCH':
            return BookingCancellationSerializer

        return BookingSerializer


# Admin: View All Customer Bookings
@extend_schema(
    tags=['Admin Bookings'],
    summary='List all customer bookings',
    description='Allow administrators to retrieve all customer bookings.'
)
class AdminBookingListAPIView(generics.ListAPIView):

    queryset = Booking.objects.all().order_by('-created_at')
    serializer_class = BookingSerializer
    permission_classes = [IsAdminUser]


# Admin: View and Update Individual Booking
@extend_schema_view(
    get=extend_schema(
        tags=['Admin Bookings'],
        summary='Retrieve any booking',
        description='Allow administrators to view details of any customer booking.'
    ),
    patch=extend_schema(
        tags=['Admin Bookings'],
        summary='Update booking status',
        description='Allow administrators to update a booking status to Pending, Confirmed, Cancelled or Completed.'
    )
)
class AdminBookingDetailAPIView(generics.RetrieveUpdateAPIView):

    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    permission_classes = [IsAdminUser]

    http_method_names = ['get', 'patch', 'head', 'options']

    def get_serializer_class(self):

        if self.request.method == 'PATCH':
            return AdminBookingStatusSerializer

        return BookingSerializer
