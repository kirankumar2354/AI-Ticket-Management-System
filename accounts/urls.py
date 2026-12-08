
from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
    TokenBlacklistView,
)
from .serializers import CustomTokenObtainPairSerializer
from .views import (
    CreateRolesView,
    RegisterView,
    PasswordResetView,
    AdminCreateUserView,
    AdminUserListView,
    AdminDeleteUserView,
    AdminUpdateUserView
)
urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path(
    'login/',
    TokenObtainPairView.as_view(
        serializer_class=CustomTokenObtainPairSerializer
    ),
    name='token_obtain_pair'
),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('logout/', TokenBlacklistView.as_view(), name='logout'),
    path('password-reset/', PasswordResetView.as_view(), name='password_reset'),
    path('create-roles/', CreateRolesView.as_view(), name='create_roles'),

    path('admin/create-user/', AdminCreateUserView.as_view(), name='admin_create_user'),
    path('admin/users/', AdminUserListView.as_view(), name='admin_user_list'),
    path('admin/users/<int:pk>/', AdminDeleteUserView.as_view(), name='admin_delete_user'),
    path('admin/users/update/<int:pk>/', AdminUpdateUserView.as_view(), name='admin_update_user'),
]
