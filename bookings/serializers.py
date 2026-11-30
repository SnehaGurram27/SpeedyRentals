
from rest_framework import serializers
from django.utils import timezone
from .models import Booking


# Customer Booking Serializer
class BookingSerializer(serializers.ModelSerializer):

    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ['user', 'total_amount', 'status']

    def validate(self, attrs):

        pickup_date = attrs.get('pickup_date')
        return_date = attrs.get('return_date')

        # Check pickup date
        if pickup_date and pickup_date < timezone.localdate():
            raise serializers.ValidationError({
                'pickup_date': 'Pickup date cannot be in the past.'
            })

        # Check return date
        if pickup_date and return_date and return_date <= pickup_date:
            raise serializers.ValidationError({
                'return_date': 'Return date must be after pickup date.'
            })

        return attrs


# Booking Cancellation Serializer
class BookingCancellationSerializer(serializers.ModelSerializer):

    status = serializers.ChoiceField(
        choices=[('Cancelled', 'Cancelled')]
    )

    class Meta:
        model = Booking
        fields = ['status']

    def validate(self, attrs):

        if self.instance.status not in ['Pending', 'Confirmed']:
            raise serializers.ValidationError(
                "This booking cannot be cancelled."
            )

        return attrs


# Admin Booking Status Serializer
class AdminBookingStatusSerializer(serializers.ModelSerializer):

    status = serializers.ChoiceField(
        choices=Booking.STATUS_CHOICES
    )

    class Meta:
        model = Booking
        fields = ['status']
