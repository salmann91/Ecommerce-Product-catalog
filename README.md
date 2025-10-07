# E-Commerce Product Catalog

A modern, full-stack e-commerce application built with React, Redux Toolkit, and modern web technologies. This application provides a complete product catalog with user authentication, shopping cart functionality, and admin dashboard.

## Features

- **User Authentication**: Secure login/register system with JWT tokens
- **Product Catalog**: Browse and search products with filtering capabilities
- **Shopping Cart**: Add/remove items, update quantities, and checkout
- **User Dashboard**: View order history and manage profile
- **Admin Dashboard**: Manage products, orders, and users
- **Responsive Design**: Mobile-first design that works on all devices
- **Real-time Updates**: Live cart updates and notifications

## Project Structure

```
E-Commerce-Product-Catalog/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── LoadingSpinner.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── SearchFilter.js
│   │   └── Toast.js
│   ├── pages/
│   │   ├── AdminDashboard.js
│   │   ├── Cart.js
│   │   ├── ProductDetail.js
│   │   ├── ProductList.js
│   │   └── UserDashboard.js
│   ├── store/
│   │   ├── authSlice.js
│   │   ├── cartSlice.js
│   │   ├── index.js
│   │   ├── productSlice.js
│   │   └── toastSlice.js
│   ├── utils/
│   │   └── api.js
│   ├── App.js
│   ├── index.css
│   └── index.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd E-Commerce-Product-Catalog
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

## Demo Credentials

The application uses mock data - no backend required! Use these credentials to test:

### Admin Account
- **Email:** admin@ecommerce.com
- **Password:** admin123

### User Accounts
- **Email:** john@example.com
- **Password:** user123
- **Email:** jane@example.com
- **Password:** user123

### Available Scripts

- `npm start` - Start the development server
- `npm build` - Build the app for production
- `npm test` - Run tests
- `npm run dev` - Alias for `npm start`

## Mock Data Features

This application uses comprehensive mock data instead of a real backend:

- **10 Sample Products** across 6 categories with realistic data
- **3 Demo Users** (1 admin, 2 regular users)
- **Sample Orders** with order history
- **Realistic API Delays** (500ms) to simulate network requests
- **Persistent Sessions** using localStorage
- **Full CRUD Operations** for products (admin only)
- **Search & Filtering** functionality
- **Shopping Cart** with persistent storage
- **Order Management** system

## Configuration

The application uses mock data and doesn't require any backend configuration. All data is stored in memory and localStorage.

## Technologies Used

- **React 18** - Frontend framework
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **CSS3** - Styling

## Mock API Integration

The application uses a comprehensive mock API system that simulates all backend functionality:

- **Authentication** - Login/register with JWT-like tokens
- **Product Management** - Full CRUD operations for products
- **Order Processing** - Create and manage orders
- **User Management** - Role-based access control
- **Search & Filtering** - Advanced product filtering
- **Error Handling** - Proper HTTP status codes and error messages

No backend server required - everything runs in the browser!

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## License

This project is licensed under the MIT License.