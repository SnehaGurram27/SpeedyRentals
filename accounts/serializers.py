
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password

from rest_framework import serializers

from .models import Profile


User = get_user_model()


# User Registration Serializer
class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        required=True
    )

    confirm_password = serializers.CharField(
        write_only=True,
        required=True
    )

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'password',
            'confirm_password'
        ]
        read_only_fields = ['id']

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )
        return value

    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError({
                'confirm_password': "Passwords do not match."
            })

        validate_password(data['password'])

        return data

    def create(self, validated_data):
        validated_data.pop('confirm_password')

        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )

        return user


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
