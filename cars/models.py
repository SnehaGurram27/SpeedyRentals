
from django.db import models


class Car(models.Model):

    name = models.CharField(max_length=100)

    brand = models.CharField(max_length=100)

    model = models.CharField(max_length=100)

    registration_number = models.CharField(
        max_length=20,
        unique=True
    )

    price_per_day = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    fuel_type = models.CharField(max_length=30)

    transmission = models.CharField(max_length=30)

    seats = models.PositiveIntegerField()

    is_available = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.brand} {self.name}"
