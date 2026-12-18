# Inventory Management System

## Live Demo

Frontend: https://agasthyaharichandran934-svg.github.io/inventory-management-system/

Note: This is a frontend-only deployment. Backend functionality requires a running Django server and PostgreSQL database.

## 1. Project Overview

The Inventory Management System is a web-based application designed to help companies manage products, warehouses, stock levels, stock movements and employees.

The system supports multiple companies with separate inventory data and role-based access control for Admin, Manager and Staff users.

## 2. Technology Stack

### Backend
- Python
- Django
- Django REST Framework
- PostgreSQL
- Simple JWT Authentication
- drf-spectacular (API Documentation)

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- CSS

## 3. Features

### Authentication and Company Management
- Company registration.
- User login using JWT authentication.
- Company-based data separation.
- Role-based access control.

### Product Management
- Create and view products.
- Product name, SKU, description and price.
- Unique SKU validation within each company.

### Warehouse Management
- Create and view warehouses.
- Store warehouse names and locations.

### Stock Management
- View available stock levels.
- Record Stock In and Stock Out transactions.
- Automatically update stock quantities.
- Maintain stock movement history.
- Prevent negative stock.
- Validate transaction quantities.

### Employee Management
- Admin can create employees.
- Assign Manager and Staff roles.
- View employees belonging to the same company.

## 4. User Roles and Permissions

| Feature | Admin | Manager | Staff |
|---|---|---|---|
| View products | Yes | Yes | Yes |
| Create products | Yes | Yes | No |
| Create warehouses | Yes | No | No |
| View stock levels | Yes | Yes | Yes |
| Record stock movements | Yes | Yes | No |
| Manage employees | Yes | No | No |

##