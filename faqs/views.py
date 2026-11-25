from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.permissions import SAFE_METHODS
from .models import FAQ
from .serializers import FAQSerializer


class FAQListCreateView(generics.ListCreateAPIView):

    queryset = FAQ.objects.all()
    serializer_class = FAQSerializer

    def get_permissions(self):

        if self.request.method in SAFE_METHODS:
            return [IsAuthenticated()]

        return [IsAdminUser()]


class FAQDetailView(generics.RetrieveUpdateDestroyAPIView):

    queryset = FAQ.objects.all()
    serializer_class = FAQSerializer

    def get_permissions(self):

        if self.request.method in SAFE_METHODS:
            return [IsAuthenticated()]

        return [IsAdminUser()]