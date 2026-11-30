from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from drf_spectacular.views import (
    SpectacularAPIView,
    SpectacularSwaggerView,
    SpectacularRedocView
)
from drf_spectacular.utils import extend_schema

# Documented JWT Login API
class DocumentedTokenObtainPairView(TokenObtainPairView):

    @extend_schema(
        tags=['Authentication'],
        summary='User login',
        description='Authenticate using username and password. Returns access and refresh JWT tokens.'
    )
    def post(self, request, *args, **kwargs):
        return super().post(request, *args, **kwargs)


# Documented JWT Token Refresh API
class DocumentedTokenRefreshView(TokenRefreshView):

    @extend_schema(
        tags=['Authentication'],
        summary='Refresh access token',
        description='Generate a new access token using a valid refresh token.'
    )
    def post(self, request, *args, **kwargs):
        return super().post(request, *args, **kwargs)

urlpatterns = [

    # Django admin
    path('admin/', admin.site.urls),

    # Application APIs
    path('api/accounts/', include('accounts.urls')),

    path('api/cars/', include('cars.urls')),

    path('api/bookings/', include('bookings.urls')),

    path(
        'api/token/',
        DocumentedTokenObtainPairView.as_view(),
        name='token_obtain_pair'
    ),

    path(
        'api/token/refresh/',
        DocumentedTokenRefreshView.as_view(),
        name='token_refresh'
    ),
    # API Documentation
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),

    path('api/docs/',SpectacularSwaggerView.as_view(url_name='schema'),name='swagger-ui'),

    path('api/redoc/', SpectacularRedocView.as_view(url_name='schema'),name='redoc'),

]