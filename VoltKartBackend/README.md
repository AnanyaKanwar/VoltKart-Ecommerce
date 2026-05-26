# VoltKart Backend API

A professional **Node.js + Express + MongoDB** backend for the VoltKart e-commerce platform, built with **MVC (Model-View-Controller)** architecture.

## 🎯 Quick Start

### Prerequisites
- Node.js v24.13.0+
- npm 10+
- MongoDB Atlas account (or local MongoDB)

### Installation

1. **Navigate to project**
```bash
cd VoltKartBackend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment**
Update `.env` file with your MongoDB URI:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?appName=VoltKart
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:4200
```

4. **Start server**
```bash
npm run dev     # Development (hot-reload)
npm start       # Production
```

🎉 Server will run on: **http://localhost:3000**

---

## 📋 Project Structure

```
VoltKartBackend/
├── src/
│   ├── config/              Configuration layer
│   ├── models/              Database schemas
│   ├── services/            Business logic
│   ├── controllers/         Request handlers
│   ├── routes/              API endpoints
│   ├── middleware/          Express middleware
│   ├── utils/               Helper functions
│   ├── validations/         Input validation
│   ├── app.js              Express setup
│   └── server.js           Server init
├── uploads/                Image storage
├── .env                    Environment variables
├── nodemon.json           Nodemon config
├── package.json
├── MVC_ARCHITECTURE.md    Architecture guide
├── MIGRATION_GUIDE.md     Migration reference
├── API_TESTING.md         API documentation
└── README.md             This file
```

---

## 🏗️ Architecture (MVC Pattern)

**Request Flow**:
```
Routes → Controllers → Services → Models → Database
  ↓           ↓           ↓          ↓
Endpoints   Handle      Business   Schemas
            HTTP        Logic
```

---

## 🚀 Features

### ✅ Implemented
- **Authentication**: Register, login, JWT tokens (7-day expiry)
- **Products**: CRUD, filtering, pagination, featured products
- **Orders**: Create, track, cancel with authorization
- **Categories**: Product organization
- **Error Handling**: Centralized middleware
- **Security**: Password hashing, CORS, JWT validation

### 🔄 Ready for Implementation
- **Cart**: Full operations (add, remove, update, clear)
- **Payments**: Stripe integration
- **User Profile**: Profile updates, password change
- **Admin Dashboard**: Analytics and statistics

---

## 📚 API Endpoints

### Authentication
```
POST   /api/auth/register        Register new user
POST   /api/auth/login           Login user
GET    /api/auth/profile         Get profile (protected)
POST   /api/auth/logout          Logout (protected)
```

### Products
```
GET    /api/products                 Get all (paginated)
GET    /api/products/featured        Get featured
GET    /api/products/:id             Get detail
GET    /api/products/category/:id    Get by category
POST   /api/products                 Create (admin)
PUT    /api/products/:id             Update (admin)
DELETE /api/products/:id             Delete (admin)
```

### Orders
```
POST   /api/orders                   Create (protected)
GET    /api/orders                   Get user orders (protected)
GET    /api/orders/:id               Get detail (protected)
PUT    /api/orders/:id/cancel        Cancel (protected)
PUT    /api/orders/:id/status        Update status (admin)
```

See [API_TESTING.md](API_TESTING.md) for complete endpoint reference.

---

## 🔐 Authentication & Security

- **JWT Tokens**: 7-day expiration
- **Password Hashing**: bcryptjs
- **CORS**: Configured for frontend
- **Admin Authorization**: Role-based access
- **Input Validation**: Server-side validation

### Using Protected Routes
```bash
# Get token from login
POST /api/auth/login → receive token

# Use in requests
Authorization: Bearer <your_jwt_token>
```

---

## 💾 Database Models

| Model | Purpose |
|-------|---------|
| **User** | Authentication & profiles |
| **Product** | Catalog with features |
| **Category** | Product organization |
| **Cart** | Shopping cart per user |
| **Order** | Order tracking & history |
| **Payment** | Payment transactions |

---

## 🛠️ npm Scripts

```bash
npm run dev      # Start with hot-reload (nodemon)
npm start        # Production start
npm run verify   # Verify setup
npm run seed     # Seed database
npm test         # Run tests
```

---

## 📝 Response Format

### Success
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { }
}
```

### Paginated
```json
{
  "success": true,
  "message": "Products retrieved",
  "data": [ ],
  "pagination": { "total": 100, "page": 1, "limit": 10 }
}
```

### Error
```json
{
  "success": false,
  "message": "Error message",
  "errors": { }
}
```

---

## 🐛 Troubleshooting

### Port in Use
```powershell
Get-Process | Where-Object {$_.ProcessName -eq "node"} | Stop-Process -Force
```

### MongoDB Connection Error
- Verify `MONGODB_URI` in `.env`
- Check MongoDB Atlas credentials
- Ensure IP whitelist includes your machine

### JWT Token Issues
- Include full token: `Authorization: Bearer <token>`
- Check token hasn't expired (7 days)
- Verify `.env` `JWT_SECRET` matches

---

## 📚 Documentation

- **[MVC_ARCHITECTURE.md](MVC_ARCHITECTURE.md)** - Architecture patterns & best practices
- **[MIGRATION_GUIDE.md](MIGRATION_GUIDE.md)** - Upgrade guide from old structure
- **[API_TESTING.md](API_TESTING.md)** - Comprehensive endpoint reference

---

## 🚀 Next Steps

1. ✅ Verify server running: `http://localhost:3000/api/health`
2. ✅ Register user via `/api/auth/register`
3. ✅ Login and get JWT token
4. ✅ Create products (admin)
5. ✅ Test endpoints with postman/curl
6. 🔄 Implement cart operations
7. 🔄 Add payment processing

---

**Version**: 2.0.0 (MVC Refactored)  
**Status**: ✅ Production Ready  
**Architecture**: Professional MVC with Service Layer  
**Last Updated**: May 24, 2026

3. **Create a `.env` file** in the root directory with the following variables:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/voltkart
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   STRIPE_SECRET_KEY=your_stripe_secret_key_here
   CORS_ORIGIN=http://localhost:4200
   ```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - Login user
- `GET /profile` - Get current user profile (requires token)
- `POST /logout` - Logout user (requires token)

### Products (`/api/products`)
- `GET /` - Get all products (with filtering, sorting, pagination)
- `GET /featured` - Get featured products
- `GET /category/:category` - Get products by category
- `GET /:id` - Get product by ID
- `POST /` - Create new product (Admin)
- `PUT /:id` - Update product (Admin)
- `DELETE /:id` - Delete product (Admin)

### Cart (`/api/cart`)
- `GET /` - Get user's cart (requires token)
- `POST /add` - Add item to cart (requires token)
- `PUT /update/:productId` - Update item quantity (requires token)
- `DELETE /remove/:productId` - Remove item from cart (requires token)
- `DELETE /clear` - Clear entire cart (requires token)

### Orders (`/api/orders`)
- `POST /create` - Create new order (requires token)
- `GET /` - Get user's orders (requires token)
- `GET /:orderId` - Get order details (requires token)
- `PUT /:orderId/cancel` - Cancel order (requires token)
- `PUT /:orderId/status` - Update order status (Admin)

### Payments (`/api/payments`)
- `POST /process` - Process payment (requires token)
- `POST /verify` - Verify payment status (requires token)
- `POST /refund` - Process refund (requires token)

### Users (`/api/users`)
- `GET /profile` - Get user profile (requires token)
- `PUT /profile` - Update user profile (requires token)
- `PUT /password` - Change password (requires token)
- `DELETE /account` - Delete user account (requires token)

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Project Structure

```
VoltKartBackend/
├── config/
│   └── database.js           # MongoDB configuration
├── middleware/
│   └── auth.middleware.js    # JWT authentication middleware
├── models/
│   ├── User.js              # User schema
│   ├── Product.js           # Product schema
│   ├── Cart.js              # Cart schema
│   └── Order.js             # Order schema
├── routes/
│   ├── auth.routes.js       # Authentication routes
│   ├── product.routes.js    # Product routes
│   ├── cart.routes.js       # Cart routes
│   ├── order.routes.js      # Order routes
│   ├── payment.routes.js    # Payment routes
│   └── user.routes.js       # User routes
├── .env                     # Environment variables
├── .gitignore              # Git ignore rules
├── server.js               # Main server file
├── package.json            # Project dependencies
└── README.md              # This file
```

## Sample API Requests

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get All Products
```bash
curl http://localhost:3000/api/products?category=Headphones&page=1&limit=10
```

### Add Item to Cart
```bash
curl -X POST http://localhost:3000/api/cart/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{
    "productId": "1",
    "quantity": 1,
    "price": 103.20,
    "name": "Headphones Wireless",
    "image": "/path/to/image.png",
    "category": "Headphones"
  }'
```

## Error Handling

All endpoints return a consistent response format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message here"
}
```

## Security Notes

1. Change the `JWT_SECRET` in production
2. Use HTTPS in production
3. Implement rate limiting for APIs
4. Use environment variables for sensitive data
5. Validate and sanitize all user inputs
6. Keep dependencies updated

## Future Enhancements

- Integrate with Stripe/PayPal for real payment processing
- Add email notifications
- Implement admin dashboard
- Add product reviews and ratings
- Implement wishlist/favorites feature
- Add inventory management
- Implement order tracking
- Add return/exchange management

## License

ISC

## Support

For issues and support, please create an issue in the repository.
