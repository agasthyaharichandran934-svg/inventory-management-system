# Inventory Management System – Frontend

## Overview
This is the React frontend for the Inventory Management System. It provides an interface for managing products, warehouses, stock levels, stock movements and employees.

## Technology Stack
- React.js
- Vite
- JavaScript
- Axios
- CSS
- Django REST Framework (Backend API)

## Features
- User login using JWT authentication.
- Dashboard with navigation to different modules.
- Product listing and creation.
- Warehouse listing and creation.
- Stock level monitoring.
- Stock In and Stock Out transactions.
- Movement history with updated stock balance.
- Employee creation and listing.
- Role-based access control through backend APIs.

## Setup Instructions

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
npm run dev
```

### 3. Open the application
```text
http://localhost:5173/
```

## Backend Connection

The frontend communicates with the Django REST API running at:

```text
http://127.0.0.1:8000/api/
```

Make sure the Django backend and PostgreSQL database are running before using the frontend.

## Authentication
JWT access and refresh tokens are stored in browser local storage and the access token is attached to API requests using Axios.

## Note
This project was developed as an Inventory Management System assignment.
