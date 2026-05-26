# VoltKart Backend - API Testing Guide

## ✅ Server Status

**Status**: Running ✓  
**URL**: http://localhost:3000  
**Health Check**: http://localhost:3000/api/health  
**Port**: 3000  
**Environment**: development  
**Architecture**: MVC (Model-View-Controller)

## 🧪 Testing Endpoints

### 1. Health Check
```
GET http://localhost:3000/api/health
```
**Response**:
```json
{
  "status": "Server is running",
  "timestamp": "2026-05-24T...",
  "environment": "development"
}
```

---

## 🔐 Authentication Endpoints

### Register User
```
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### Login User
```
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Profile (Protected)
```
GET http://localhost:3000/api/auth/profile
Authorization: Bearer <your_jwt_token>
```

---

## 👑 Admin Verification Routes

Use these routes to verify whether admin authorization is working correctly.

### Step 1: Login As Admin
```
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "yourPassword"
}
```

**Expected Response**:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "<jwt_token>",
    "user": {
      "role": "admin"
    }
  }
}
```

### Step 2: Login As Normal User
```
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "yourPassword"
}
```

**Expected Response**:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "<jwt_token>",
    "user": {
      "role": "user"
    }
  }
}
```

### Admin Category Routes

#### Create Category
```
POST http://localhost:3000/api/categories
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Gaming Consoles",
  "description": "Console category"
}
```

**Expected With Admin Token**:
```json
{
  "success": true,
  "message": "Category created",
  "data": {
    "category": {
      "name": "Gaming Consoles",
      "slug": "gaming-consoles"
    }
  }
}
```

**Expected With User Token**:
```json
{
  "success": false,
  "message": "Access denied. Admin privileges required"
}
```

**Expected Without Token**:
```json
{
  "success": false,
  "message": "No token provided"
}
```

#### Update Category
```
PUT http://localhost:3000/api/categories/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Gaming Consoles Updated"
}
```

**Expected With Admin Token**:
```json
{
  "success": true,
  "message": "Category updated"
}
```

#### Delete Category
```
DELETE http://localhost:3000/api/categories/:id
Authorization: Bearer <admin_token>
```

**Expected With Admin Token**:
```json
{
  "success": true,
  "message": "Category deleted",
  "data": null
}
```

If the category still has linked products, a valid business-rule failure is also possible:

```json
{
  "success": false,
  "message": "Cannot delete category with existing products"
}
```

### Admin Product Routes

#### Create Product
```
POST http://localhost:3000/api/products
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Admin Test Product",
  "slug": "admin-test-product",
  "category": "<category_id>",
  "price": 999,
  "stock": 10
}
```

**Expected With Admin Token**:
```json
{
  "success": true,
  "message": "Product created"
}
```

**Expected With User Token**:
```json
{
  "success": false,
  "message": "Access denied. Admin privileges required"
}
```

#### Update Product
```
PUT http://localhost:3000/api/products/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "price": 899
}
```

**Expected With Admin Token**:
```json
{
  "success": true,
  "message": "Product updated"
}
```

#### Delete Product
```
DELETE http://localhost:3000/api/products/:id
Authorization: Bearer <admin_token>
```

**Expected With Admin Token**:
```json
{
  "success": true,
  "message": "Product deleted",
  "data": null
}
```

### Admin Order Route

#### Update Order Status
```
PUT http://localhost:3000/api/orders/:id/status
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "orderStatus": "shipped",
  "trackingNumber": "TRK12345"
}
```

**Expected With Admin Token**:
```json
{
  "success": true,
  "message": "Order status updated"
}
```

**Expected With User Token**:
```json
{
  "success": false,
  "message": "Access denied. Admin privileges required"
}
```

### Pass/Fail Rule

Admin is working correctly if:

1. Admin token gets `200` or `201` on admin-only routes.
2. Normal user token gets `403` on the same routes.
3. Missing token gets `401`.
4. Public read routes like `GET /api/categories` and `GET /api/products` still work.

---

## 📦 Product Endpoints

### Get All Products
```
GET http://localhost:3000/api/products?page=1&limit=10&search=laptop
```

### Get Featured Products
```
GET http://localhost:3000/api/products/featured?limit=5
```

### Get Product by ID
```
GET http://localhost:3000/api/products/:id
```

### Get Products by Category
```
GET http://localhost:3000/api/products/category/:categoryId?page=1&limit=10
```

### Create Product (Admin Only)
```
POST http://localhost:3000/api/products
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "New Product",
  "slug": "new-product",
  "description": "Product description",
  "category": "category_id",
  "price": 99.99,
  "stock": 100
}
```

---

## 🛒 Order Endpoints

### Create Order (Protected)
```
POST http://localhost:3000/api/orders
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "shippingAddress": "123 Main St, City, State"
}
```

### Get User Orders (Protected)
```
GET http://localhost:3000/api/orders?page=1&limit=10
Authorization: Bearer <your_token>
```

### Get Order Details (Protected)
```
GET http://localhost:3000/api/orders/:id
Authorization: Bearer <your_token>
```

---

## 📝 Response Format

**Success**:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* data */ }
}
```

**Error**:
```json
{
  "success": false,
  "message": "Error message"
}
```

---

**Status**: MVC Architecture Complete ✓
Content-Type: application/json

{
  "id": "3",
  "name": "USB-C Cable Premium",
  "category": "Cables",
  "image": "/resuableIcons/CableUSB.png",
  "price": 12.99,
  "originalPrice": 19.99,
  "rating": 4.6,
  "reviews": 15,
  "tags": ["budget-friendly"],
  "sku": "CABLE-USB-03",
  "inStock": 200,
  "description": "High-speed USB-C charging and data transfer cable"
}

// ============ CART ============

// 10. Get user's cart
GET http://localhost:3000/api/cart
Authorization: Bearer YOUR_JWT_TOKEN

// 11. Add item to cart
POST http://localhost:3000/api/cart/add
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "productId": "1",
  "quantity": 1,
  "price": 103.20,
  "name": "Headphones Wireless",
  "image": "/resuableIcons/PinkHeadPhone.png",
  "category": "Headphones"
}

// 12. Update cart item quantity
PUT http://localhost:3000/api/cart/update/1
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "quantity": 2
}

// 13. Remove item from cart
DELETE http://localhost:3000/api/cart/remove/1
Authorization: Bearer YOUR_JWT_TOKEN

// 14. Clear entire cart
DELETE http://localhost:3000/api/cart/clear
Authorization: Bearer YOUR_JWT_TOKEN

// ============ ORDERS ============

// 15. Create new order
POST http://localhost:3000/api/orders/create
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "shippingAddress": {
    "street": "123 Main Street",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "credit_card"
}

// 16. Get user's orders
GET http://localhost:3000/api/orders
Authorization: Bearer YOUR_JWT_TOKEN

// 17. Get order details
GET http://localhost:3000/api/orders/ORDER_ID
Authorization: Bearer YOUR_JWT_TOKEN

// 18. Cancel order
PUT http://localhost:3000/api/orders/ORDER_ID/cancel
Authorization: Bearer YOUR_JWT_TOKEN

// 19. Update order status (Admin)
PUT http://localhost:3000/api/orders/ORDER_ID/status
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "orderStatus": "shipped",
  "trackingNumber": "TRK123456789"
}

// ============ PAYMENTS ============

// 20. Process payment
POST http://localhost:3000/api/payments/process
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "orderId": "ORDER_ID",
  "cardDetails": {
    "cardNumber": "1234567890123456",
    "expiryDate": "12/25",
    "cvv": "123",
    "cardholderName": "John Doe"
  }
}

// 21. Verify payment status
POST http://localhost:3000/api/payments/verify
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "orderId": "ORDER_ID"
}

// 22. Process refund
POST http://localhost:3000/api/payments/refund
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "orderId": "ORDER_ID",
  "reason": "Changed mind"
}

// ============ USERS ============

// 23. Get user profile
GET http://localhost:3000/api/users/profile
Authorization: Bearer YOUR_JWT_TOKEN

// 24. Update user profile
PUT http://localhost:3000/api/users/profile
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "name": "John Updated",
  "phone": "+1234567890",
  "address": {
    "street": "456 Oak Avenue",
    "city": "San Francisco",
    "state": "CA",
    "zipCode": "94102",
    "country": "USA"
  }
}

// 25. Change password
PUT http://localhost:3000/api/users/password
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "currentPassword": "password123",
  "newPassword": "newpassword456",
  "confirmPassword": "newpassword456"
}

// 26. Delete user account
DELETE http://localhost:3000/api/users/account
Authorization: Bearer YOUR_JWT_TOKEN

// ============ HEALTH CHECK ============

// 27. Check backend health
GET http://localhost:3000/api/health
