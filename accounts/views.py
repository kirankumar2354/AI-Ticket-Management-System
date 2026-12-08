
from rest_framework import generics
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAdminUser, IsAuthenticated
from django.contrib.auth.models import Group,User

from .serializers import (
    RegisterSerializer,
    PasswordResetSerializer,
    AdminCreateUserSerializer,
    AdminUserListSerializer,
    AdminUpdateUserSerializer
)

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer


class PasswordResetView(generics.GenericAPIView):
    serializer_class = PasswordResetSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(
            {"message": "Password reset successful"},
            status=status.HTTP_200_OK
        )


class CreateRolesView(generics.GenericAPIView):
    permission_classes = [IsAdminUser]

    def post(self, request):
        roles = ['Admin', 'Agent', 'Customer']

        for role in roles:
            Group.objects.get_or_create(name=role)

        return Response(
            {"message": "Roles created successfully"},
            status=status.HTTP_200_OK
        )


class AdminCreateUserView(generics.CreateAPIView):
    serializer_class = AdminCreateUserSerializer
    permission_classes = [IsAdminUser]

class AdminUserListView(generics.ListAPIView):
    queryset = User.objects.all().order_by('-id')
    serializer_class = AdminUserListSerializer
    permission_classes = [IsAdminUser]
    
class AdminDeleteUserView(generics.DestroyAPIView):
    serializer_class = AdminUserListSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        return User.objects.filter(
            is_staff=False,
            is_superuser=False
        ).exclude(id=self.request.user.id)
    
class AdminUpdateUserView(generics.UpdateAPIView):
    serializer_class = AdminUpdateUserSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        return User.objects.filter(
            is_staff=False,
            is_superuser=False
        ).exclude(
            id=self.request.user.id
        ).exclude(
            groups__name='Admin'
        ).distinct()