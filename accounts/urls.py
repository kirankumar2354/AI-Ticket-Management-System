
from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
    TokenBlacklistView,
)

from .views import (
    CreateRolesView,
    RegisterView,
    PasswordResetView,
    AdminCreateUserView
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('logout/', TokenBlacklistView.as_view(), name='logout'),
    path('password-reset/', PasswordResetView.as_view(), name='password_reset'),
    path('create-roles/', CreateRolesView.as_view(), name='create_roles'),

    path('admin/create-user/', AdminCreateUserView.as_view(), name='admin_create_user'),
]
