
from rest_framework import serializers
from django.contrib.auth.models import User, Group



class RegisterSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = ['username', 'email', 'password']
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )

        group, created = Group.objects.get_or_create(
            name='Customer'
        )

        user.groups.add(group)

        return user



class AdminCreateUserSerializer(serializers.Serializer):

    username = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    role = serializers.ChoiceField(
        choices=['Agent', 'Customer']
    )

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError(
                "Username already exists"
            )
        return value

    def create(self, validated_data):
        role = validated_data.pop('role')

        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )

        group, created = Group.objects.get_or_create(
            name=role
        )

        user.groups.add(group)

        return user
    def to_representation(self, instance):
        return {
            "id": instance.id,
            "username": instance.username,
            "email": instance.email,
            "role": instance.groups.first().name if instance.groups.exists() else None
        }


class PasswordResetSerializer(serializers.Serializer):

    old_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True)

    def validate_old_password(self, value):
        user = self.context['request'].user

        if not user.check_password(value):
            raise serializers.ValidationError(
                "Current password is incorrect."
            )

        return value

    def save(self):
        user = self.context['request'].user
        user.set_password(self.validated_data['new_password'])
        user.save()

        return user

from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):

    def validate(self, attrs):
        data = super().validate(attrs)

        user = self.user

        if user.is_superuser or user.is_staff:
            role = "Admin"
        elif user.groups.filter(name="Agent").exists():
            role = "Agent"
        else:
            role = "Customer"

        data["role"] = role
        data["username"] = user.username

        return data
    
class AdminUserListSerializer(serializers.ModelSerializer):
    role = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role']

    def get_role(self, obj):
        if obj.is_superuser or obj.is_staff:
            return 'Admin'

        group = obj.groups.first()

        if group:
            return group.name

        return None


class AdminUpdateUserSerializer(serializers.ModelSerializer):
    role = serializers.ChoiceField(
        choices=[
            ('Agent', 'Agent'),
            ('Customer', 'Customer')
        ]
    )

    class Meta:
        model = User
        fields = ['email', 'role']

    def update(self, instance, validated_data):
        role = validated_data.pop('role')

        instance.email = validated_data.get('email', instance.email)
        instance.save()

        group = Group.objects.get(name=role)
        instance.groups.set([group])

        return instance

    def to_representation(self, instance):
        return {
            'id': instance.id,
            'username': instance.username,
            'email': instance.email,
            'role': instance.groups.first().name if instance.groups.exists() else None
        }