
from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .views import RegisterView, EmployeeCreateView
from .views import RegisterView, EmployeeCreateView, EmployeeListView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('employees/', EmployeeCreateView.as_view(), name='employees'),
    path('employees/list/', EmployeeListView.as_view(), name='employee-list'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
