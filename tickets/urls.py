from django.urls import path
from .views import (
    CreateTicketView,
    TicketListView,
    AssignTicketView,
    TicketStatusView,
    TicketDetailView,
    TicketStatsView,
    AIReplyView
)

urlpatterns = [
    path('create/', CreateTicketView.as_view(), name='create_ticket'),
     path('list/', TicketListView.as_view(), name='ticket_list'),
     path('assign/<int:pk>/', AssignTicketView.as_view(), name='assign_ticket'),
     path('status/<int:pk>/', TicketStatusView.as_view(), name='ticket_status'),
     path('detail/<int:pk>/', TicketDetailView.as_view(), name='ticket_detail'),
     path('stats/', TicketStatsView.as_view(), name='ticket_stats'),
     path('ai-reply/', AIReplyView.as_view(), name='ai_reply'),
]