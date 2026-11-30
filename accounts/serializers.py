
from rest_framework import serializers
from .models import Profile


# User Profile Serializer
class ProfileSerializer(serializers.ModelSerializer):

    address = serializers.CharField(
        required=False,
        allow_blank=True,
        trim_whitespace=False
    )

    def validate_phone_number(self, value):

        if value and not value.isdigit():
            raise serializers.ValidationError(
                "Phone number must contain only digits."
            )

        if value and len(value) != 10:
            raise serializers.ValidationError(
                "Phone number must be exactly 10 digits."
            )

        return value

    def validate_address(self, value):

        if value and not value.strip():
            raise serializers.ValidationError(
                "Address cannot contain only blank spaces."
            )

        return value

    class Meta:
        model = Profile
        fields = ['id', 'phone_number', 'address', 'created_at']
        read_only_fields = ['id', 'created_at']

