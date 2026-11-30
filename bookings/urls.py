
from django.urls import path

from .views import (
    BookingListCreateAPIView,
    BookingDetailAPIView,
    AdminBookingListAPIView,
    AdminBookingDetailAPIView
)

urlpatterns = [

    # Customer Booking APIs
    path('', BookingListCreateAPIView.as_view(), name='booking-list-create'),
    path('<int:pk>/', BookingDetailAPIView.as_view(), name='booking-detail'),

    # Admin Booking APIs
    path('admin/', AdminBookingListAPIView.as_view(), name='admin-booking-list'),
    path('admin/<int:pk>/', AdminBookingDetailAPIView.as_view(), name='admin-booking-detail'),

]
