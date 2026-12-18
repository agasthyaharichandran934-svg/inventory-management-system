
from rest_framework import serializers
from .models import Product, Warehouse, StockLevel, StockMovement


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'sku', 'description',
            'price', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class WarehouseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Warehouse
        fields = ['id', 'name', 'location', 'created_at']
        read_only_fields = ['id', 'created_at']


class StockLevelSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(
        source='product.name', read_only=True
    )
    warehouse_name = serializers.CharField(
        source='warehouse.name', read_only=True
    )

    class Meta:
        model = StockLevel
        fields = [
            'id', 'product', 'product_name',
            'warehouse', 'warehouse_name', 'quantity'
        ]
        read_only_fields = ['id', 'quantity']


class StockMovementSerializer(serializers.ModelSerializer):
    class Meta:
        model = StockMovement
        fields = [
            'id', 'product', 'warehouse',
            'movement_type', 'quantity',
            'notes', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']
