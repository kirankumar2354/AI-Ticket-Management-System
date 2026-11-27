
from rest_framework import serializers
from .models import Ticket
from django.contrib.auth.models import User


class TicketSerializer(serializers.ModelSerializer):
    ticket_number = serializers.ReadOnlyField()

    class Meta:
        model = Ticket
        fields = '__all__'
        read_only_fields = [
            'customer',
            'created_by',
            'agent',
            'status',
            'created_at'
        ]





class TicketAssignmentSerializer(serializers.ModelSerializer):

    agent = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.filter(groups__name='Agent')
    )

    class Meta:
        model = Ticket
        fields = ['agent']

class TicketStatusSerializer(serializers.ModelSerializer):

    class Meta:
        model = Ticket
        fields = ['status']