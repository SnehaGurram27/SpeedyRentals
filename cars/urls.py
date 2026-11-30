
from django.urls import path

from .views import (
    CarListAPIView,
    CarDetailAPIView,
    CarCreateAPIView,
    CarUpdateAPIView,
    CarDeleteAPIView
)

urlpatterns = [
    path('', CarListAPIView.as_view(), name='car-list'),
    path('<int:pk>/', CarDetailAPIView.as_view(), name='car-detail'),
    path('create/', CarCreateAPIView.as_view(), name='car-create'),
    path('<int:pk>/update/', CarUpdateAPIView.as_view(), name='car-update'),
    path('<int:pk>/delete/', CarDeleteAPIView.as_view(), name='car-delete'),
]
