
from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Company, UserProfile


class RegisterSerializer(serializers.ModelSerializer):
    company_name = serializers.CharField(write_only=True)
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'company_name']

    def create(self, validated_data):
        company_name = validated_data.pop('company_name')

        company = Company.objects.create(
            name=company_name,
            email=validated_data['email']
        )

        user = User.objects.create_user(**validated_data)

        UserProfile.objects.create(
            user=user,
            company=company,
            role='ADMIN'
        )

        return user

class EmployeeCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    role = serializers.ChoiceField(
        choices=[
            ('MANAGER', 'Manager'),
            ('STAFF', 'Staff'),
        ],
        write_only=True
    )

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'role']

    def create(self, validated_data):
        role = validated_data.pop('role')
        password = validated_data.pop('password')

        user = User.objects.create_user(
            password=password,
            **validated_data
        )

        UserProfile.objects.create(
            user=user,
            company=self.context['request'].user.userprofile.company,
            role=role
        )

        return user    
class EmployeeListSerializer(serializers.ModelSerializer):
    role = serializers.CharField(source='userprofile.role', read_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role']