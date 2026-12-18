from rest_framework import generics
from rest_framework.permissions import AllowAny, BasePermission
from django.contrib.auth.models import User

from .serializers import (
    RegisterSerializer,
    EmployeeCreateSerializer,
    EmployeeListSerializer
)


class IsCompanyAdmin(BasePermission):
    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False

        if not hasattr(request.user, 'userprofile'):
            return False

        return request.user.userprofile.role == 'ADMIN'


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class EmployeeCreateView(generics.CreateAPIView):
    serializer_class = EmployeeCreateSerializer
    permission_classes = [IsCompanyAdmin]


class EmployeeListView(generics.ListAPIView):
    serializer_class = EmployeeListSerializer
    permission_classes = [IsCompanyAdmin]

    def get_queryset(self):
        user = self.request.user

        return User.objects.filter(
            userprofile__company=user.userprofile.company
        ).exclude(id=user.id)