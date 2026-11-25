from django.urls import path
from .views import FAQListCreateView, FAQDetailView

urlpatterns = [
    path('', FAQListCreateView.as_view(), name='faq_list_create'),
    path('<int:pk>/', FAQDetailView.as_view(), name='faq_detail'),
]