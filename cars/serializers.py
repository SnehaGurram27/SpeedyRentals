
from rest_framework import serializers
from .models import Car


class CarSerializer(serializers.ModelSerializer):
    name = serializers.CharField(
        allow_blank=True,
        trim_whitespace=False
    )

    brand = serializers.CharField(
        allow_blank=True,
        trim_whitespace=False
    )

    # Validate car name
    def validate_name(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Car name cannot contain only blank spaces."
            )

        return value.strip()

    # Validate car brand
    def validate_brand(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Car brand cannot contain only blank spaces."
            )

        return value.strip()

    # Validate rental price
    def validate_price_per_day(self, value):

        if value <= 0:
            raise serializers.ValidationError(
                "Price per day must be greater than zero."
            )

        return value

    # Validate number of seats
    def validate_seats(self, value):

        if value <= 0:
            raise serializers.ValidationError(
                "Number of seats must be greater than zero."
            )

        return value

    class Meta:
        model = Car
        fields = '__all__'
