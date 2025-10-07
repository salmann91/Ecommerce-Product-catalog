# Mock Data Demo

This application now uses mock data instead of a real backend. Here are the demo credentials and features:

## Demo Credentials

### Admin Account
- **Email:** admin@ecommerce.com
- **Password:** admin123
- **Role:** Admin (can manage products)

### Regular User Accounts
- **Email:** john@example.com
- **Password:** user123
- **Role:** User

- **Email:** jane@example.com
- **Password:** user123
- **Role:** User

## ✅ Fixed Issues

- **Login/Registration Error Handling** - Improved error messages and validation
- **localStorage Safety** - Fixed JSON parsing errors with proper error handling
- **API Interceptors** - Fixed request/response interceptor implementation
- **Mock Data Integration** - All authentication flows now work with mock data

## Features Available with Mock Data

### ✅ User Authentication
- Login/Register functionality with proper error handling
- JWT-like token system with localStorage persistence
- Role-based access control (Admin/User)
- Persistent login state across page refreshes
- Safe localStorage handling with error recovery

### ✅ Product Management
- Browse 10 sample products across 6 categories
- Search and filter products with realistic delays
- Product details with high-quality images
- Admin can add/edit/delete products
- Proper pagination support

### ✅ Shopping Cart
- Add/remove items from cart with persistent storage
- Update quantities with real-time calculations
- User-specific cart storage (separate carts for different users)
- Calculate totals automatically

### ✅ Order Management
- Place orders with complete order data
- View order history for each user
- Order status tracking (paid/delivered)
- Sample order data for testing

### ✅ Categories
- Electronics
- Clothing
- Food & Beverages
- Sports & Fitness
- Accessories
- Home & Kitchen

## Sample Products

1. **Wireless Bluetooth Headphones** - $199.99
2. **Smart Fitness Watch** - $299.99
3. **Organic Cotton T-Shirt** - $29.99
4. **Premium Coffee Beans** - $24.99
5. **Yoga Mat Premium** - $49.99
6. **Wireless Phone Charger** - $39.99
7. **Leather Wallet** - $79.99
8. **Bluetooth Speaker** - $89.99
9. **Running Shoes** - $129.99
10. **Ceramic Coffee Mug** - $19.99

## How to Test

1. Start the application: `npm start`
2. Register a new account or use demo credentials
3. Browse products and add items to cart
4. Test admin features by logging in as admin@ecommerce.com
5. Place orders and view order history

## Mock Data Features

- **Realistic API delays** (500ms) to simulate network requests
- **Persistent data** across page refreshes using localStorage
- **Error handling** with proper HTTP status codes
- **Authentication** with JWT-like tokens
- **Role-based permissions** for admin features
- **Search and filtering** functionality
- **Pagination** support

All data is stored in memory and will reset when you refresh the page, but user sessions and cart data persist in localStorage.
