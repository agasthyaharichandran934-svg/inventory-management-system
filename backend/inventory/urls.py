
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    ProductViewSet,
    WarehouseViewSet,
    StockLevelViewSet,
    StockMovementViewSet,
)

router = DefaultRouter()

router.register('products', ProductViewSet, basename='product')
router.register('warehouses', WarehouseViewSet, basename='warehouse')
router.register('stock-levels', StockLevelViewSet, basename='stock-level')
router.register('stock-movements', StockMovementViewSet, basename='stock-movement')

urlpatterns = [
    path('', include(router.urls)),
]
