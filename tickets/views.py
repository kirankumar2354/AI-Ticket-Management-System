
from django.db.models import Q,Count
from rest_framework.filters import SearchFilter,OrderingFilter
from rest_framework import generics
from .ai_service import generate_ticket_reply
from rest_framework.response import Response
from .pagination import TicketPagination
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied
from .models import Ticket
from .serializers import (
    TicketSerializer,
    TicketAssignmentSerializer,
    TicketStatusSerializer
)
from rest_framework.permissions import IsAdminUser



class CreateTicketView(generics.CreateAPIView):

    serializer_class = TicketSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        user = self.request.user

        if user.groups.filter(name='Customer').exists():
            serializer.save(customer=user, created_by=user)

        elif user.groups.filter(name='Agent').exists():
            serializer.save(created_by=user)

        else:
            raise PermissionDenied("Only Customers and Agents can create tickets.")


class TicketListView(generics.ListAPIView):

    serializer_class = TicketSerializer
    filter_backends = [SearchFilter,OrderingFilter]
    search_fields = ['title', 'description']
    pagination_class = TicketPagination
    ordering_fields = ['created_at', 'title']
    ordering = ['-created_at']
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.is_superuser or user.is_staff:
            return Ticket.objects.all()

        if user.groups.filter(name='Agent').exists():
            return Ticket.objects.filter(
                Q(agent=user) | Q(created_by=user)
            ).distinct()

        if user.groups.filter(name='Customer').exists():
            return Ticket.objects.filter(customer=user)

        return Ticket.objects.none()

    def filter_queryset(self, queryset):
        queryset = super().filter_queryset(queryset)

        category = self.request.query_params.get('category')
        status = self.request.query_params.get('status')

        if category:
            queryset = queryset.filter(category__iexact=category)

        if status:
            queryset = queryset.filter(status__iexact=status)

        return queryset
class AssignTicketView(generics.UpdateAPIView):

    queryset = Ticket.objects.all()
    serializer_class = TicketAssignmentSerializer
    permission_classes = [IsAdminUser]


class TicketStatusView(generics.UpdateAPIView):

    queryset = Ticket.objects.all()
    serializer_class = TicketStatusSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        ticket = super().get_object()
        user = self.request.user
      

        if user.is_superuser or user.is_staff:
            return ticket

        if user.groups.filter(name='Agent').exists() and ticket.agent_id == user.id:
            return ticket

        raise PermissionDenied(
            "You are not allowed to update this ticket."
        )

class TicketDetailView(generics.RetrieveAPIView):

    serializer_class = TicketSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        

        if user.is_superuser or user.is_staff:
            return Ticket.objects.all()

        if user.groups.filter(name='Agent').exists():
            return Ticket.objects.filter(
                Q(agent=user) | Q(created_by=user)
            ).distinct()

        if user.groups.filter(name='Customer').exists():
            return Ticket.objects.filter(customer=user)

        return Ticket.objects.none()
class TicketStatsView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        if user.is_superuser or user.is_staff:
            tickets = Ticket.objects.all()
        elif user.groups.filter(name='Agent').exists():
            tickets = Ticket.objects.filter(
                Q(agent=user) | Q(created_by=user)
            ).distinct()
        elif user.groups.filter(name='Customer').exists():
            tickets = Ticket.objects.filter(customer=user)
        else:
            tickets = Ticket.objects.none()

        total = tickets.count()

        status_counts = tickets.values('status').annotate(
            count=Count('id')
        )

        category_counts = tickets.values('category').annotate(
            count=Count('id')
        )

        return Response({
            'total_tickets': total,
            'status_counts': status_counts,
            'category_counts': category_counts
        })

class AIReplyView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        title = request.data.get('title')
        description = request.data.get('description')

        if not title or not description:
            return Response(
                {'error': 'Title and description are required.'},
                status=400
            )

        try:
            reply = generate_ticket_reply(title, description)

            return Response({
                'reply': reply
            })

        except Exception as e:
            print("Gemini AI Error:", repr(e))

            return Response(
                {'error': 'Unable to generate AI reply. Please try again.'},
                status=503
            )