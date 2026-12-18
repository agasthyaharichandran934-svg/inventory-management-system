
from rest_framework import viewsets, mixins
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import BasePermission, SAFE_METHODS
from django.db import transaction


from .models import Product, Warehouse, StockLevel, StockMovement
from .serializers import (
    ProductSerializer,
    WarehouseSerializer,
    StockLevelSerializer,
    StockMovementSerializer,
)


class RolePermission(BasePermission):
    def has_permission(self, request, view):

        if not request.user.is_authenticated:
            return False

        if not hasattr(request.user, 'userprofile'):
            return False

        role = request.user.userprofile.role

        if request.method in SAFE_METHODS:
            return True

        allowed_roles = getattr(view, 'write_roles', [])

        return role in allowed_roles

class CompanyQuerysetMixin:
    permission_classes = [IsAuthenticated]

    def get_company(self):
        return self.request.user.userprofile.company


class ProductViewSet(CompanyQuerysetMixin, viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated, RolePermission]
    write_roles = ['ADMIN', 'MANAGER']
    serializer_class = ProductSerializer

    def get_queryset(self):
        return Product.objects.filter(company=self.get_company())

    def perform_create(self, serializer):
        serializer.save(company=self.get_company())


class WarehouseViewSet(CompanyQuerysetMixin, viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated, RolePermission]
    write_roles = ['ADMIN']
    serializer_class = WarehouseSerializer

    def get_queryset(self):
        return Warehouse.objects.filter(company=self.get_company())

    def perform_create(self, serializer):
        serializer.save(company=self.get_company())


class StockLevelViewSet(CompanyQuerysetMixin, viewsets.ReadOnlyModelViewSet):
    permission_classes = [IsAuthenticated, RolePermission]
    write_roles = ['ADMIN', 'MANAGER']
    serializer_class = StockLevelSerializer

    def get_queryset(self):
        return StockLevel.objects.filter(
            product__company=self.get_company(),
            warehouse__company=self.get_company()
        )


class StockMovementViewSet(CompanyQuerysetMixin,
    mixins.CreateModelMixin,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    viewsets.GenericViewSet):
    permission_classes = [IsAuthenticated, RolePermission]
    write_roles = ['ADMIN', 'MANAGER']
    serializer_class = StockMovementSerializer

    def get_queryset(self):
        return StockMovement.objects.filter(
            product__company=self.get_company(),
            warehouse__company=self.get_company()
        )

    @transaction.atomic
    def perform_create(self, serializer):
        product = serializer.validated_data['product']
        warehouse = serializer.validated_data['warehouse']
        quantity = serializer.validated_data['quantity']
        movement_type = serializer.validated_data['movement_type']

        company = self.get_company()

        # Lock product and warehouse records
        product = Product.objects.select_for_update().filter(
            id=product.id,
            company=company
        ).first()

        warehouse = Warehouse.objects.select_for_update().filter(
            id=warehouse.id,
            company=company
        ).first()

        if not product or not warehouse:
            raise ValidationError("Invalid product or warehouse.")

        if quantity <= 0:
            raise ValidationError("Quantity must be greater than zero.")

        stock, created = StockLevel.objects.get_or_create(
            product=product,
            warehouse=warehouse,
            defaults={'quantity': 0}
        )

        stock = StockLevel.objects.select_for_update().get(id=stock.id)

        if movement_type == 'OUT':
            if stock.quantity < quantity:
                raise ValidationError("Insufficient stock.")
            stock.quantity -= quantity
        else:
            stock.quantity += quantity

        stock.save()

        serializer.save(created_by=self.request.user)