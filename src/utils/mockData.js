// Mock data for the E-Commerce application
let mockUsers = [
  {
    _id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user123',
    role: 'user',
    createdAt: '2023-01-15T10:30:00Z'
  },
  {
    _id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'user123',
    role: 'user',
    createdAt: '2023-02-20T14:45:00Z'
  },
  {
    _id: '3',
    name: 'Admin User',
    email: 'admin@ecommerce.com',
    password: 'admin123',
    role: 'admin',
    createdAt: '2023-01-01T00:00:00Z'
  }
];

let mockProducts = [
  {
    _id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 199.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    stock: 50,
    rating: 4.5,
    numReviews: 128,
    createdAt: '2023-01-10T09:00:00Z'
  },
  {
    _id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking watch with heart rate monitor, GPS, and water resistance.',
    price: 299.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    stock: 25,
    rating: 4.7,
    numReviews: 89,
    createdAt: '2023-01-12T11:30:00Z'
  },
  {
    _id: '3',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable organic cotton t-shirt available in multiple colors and sizes.',
    price: 29.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    stock: 100,
    rating: 4.2,
    numReviews: 45,
    createdAt: '2023-01-15T14:20:00Z'
  },
  {
    _id: '4',
    name: 'Premium Coffee Beans',
    description: 'Single-origin coffee beans roasted to perfection. 1kg bag.',
    price: 24.99,
    category: 'Food & Beverages',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500',
    stock: 75,
    rating: 4.8,
    numReviews: 156,
    createdAt: '2023-01-18T08:15:00Z'
  },
  {
    _id: '5',
    name: 'Yoga Mat Premium',
    description: 'Non-slip yoga mat with extra cushioning and carrying strap included.',
    price: 49.99,
    category: 'Sports & Fitness',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500',
    stock: 40,
    rating: 4.6,
    numReviews: 72,
    createdAt: '2023-01-20T16:45:00Z'
  },
  {
    _id: '6',
    name: 'Wireless Phone Charger',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
    price: 39.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500',
    stock: 60,
    rating: 4.3,
    numReviews: 94,
    createdAt: '2023-01-22T12:30:00Z'
  },
  {
    _id: '7',
    name: 'Leather Wallet',
    description: 'Genuine leather wallet with RFID blocking technology and multiple card slots.',
    price: 79.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    stock: 30,
    rating: 4.4,
    numReviews: 38,
    createdAt: '2023-01-25T10:15:00Z'
  },
  {
    _id: '8',
    name: 'Bluetooth Speaker',
    description: 'Portable Bluetooth speaker with 360-degree sound and waterproof design.',
    price: 89.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    stock: 35,
    rating: 4.5,
    numReviews: 67,
    createdAt: '2023-01-28T15:20:00Z'
  },
  {
    _id: '9',
    name: 'Running Shoes',
    description: 'Lightweight running shoes with breathable mesh upper and cushioned sole.',
    price: 129.99,
    category: 'Sports & Fitness',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    stock: 45,
    rating: 4.7,
    numReviews: 123,
    createdAt: '2023-02-01T09:30:00Z'
  },
  {
    _id: '10',
    name: 'Ceramic Coffee Mug',
    description: 'Handcrafted ceramic coffee mug with ergonomic handle and dishwasher safe.',
    price: 19.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500',
    stock: 80,
    rating: 4.1,
    numReviews: 29,
    createdAt: '2023-02-03T13:45:00Z'
  }
];

export const mockCategories = [
  'Electronics',
  'Clothing',
  'Food & Beverages',
  'Sports & Fitness',
  'Accessories',
  'Home & Kitchen'
];

let mockOrders = [
  {
    _id: '1',
    user: '1',
    orderItems: [
      {
        _id: '1',
        name: 'Wireless Bluetooth Headphones',
        price: 199.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
      },
      {
        _id: '3',
        name: 'Organic Cotton T-Shirt',
        price: 29.99,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'
      }
    ],
    shippingAddress: {
      address: '123 Main St',
      city: 'New York',
      postalCode: '10001',
      country: 'USA'
    },
    paymentMethod: 'Credit Card',
    paymentResult: {
      id: 'pay_123456789',
      status: 'paid',
      update_time: '2023-02-15T10:30:00Z'
    },
    taxPrice: 23.00,
    shippingPrice: 10.00,
    totalPrice: 262.97,
    isPaid: true,
    paidAt: '2023-02-15T10:30:00Z',
    isDelivered: false,
    deliveredAt: null,
    createdAt: '2023-02-15T10:00:00Z'
  },
  {
    _id: '2',
    user: '1',
    orderItems: [
      {
        _id: '4',
        name: 'Premium Coffee Beans',
        price: 24.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500'
      }
    ],
    shippingAddress: {
      address: '123 Main St',
      city: 'New York',
      postalCode: '10001',
      country: 'USA'
    },
    paymentMethod: 'PayPal',
    paymentResult: {
      id: 'pay_987654321',
      status: 'paid',
      update_time: '2023-02-20T14:20:00Z'
    },
    taxPrice: 2.50,
    shippingPrice: 5.00,
    totalPrice: 32.49,
    isPaid: true,
    paidAt: '2023-02-20T14:20:00Z',
    isDelivered: true,
    deliveredAt: '2023-02-22T16:00:00Z',
    createdAt: '2023-02-20T14:00:00Z'
  },
  {
    _id: '3',
    user: '2',
    orderItems: [
      {
        _id: '2',
        name: 'Smart Fitness Watch',
        price: 299.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
      },
      {
        _id: '5',
        name: 'Yoga Mat Premium',
        price: 49.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500'
      }
    ],
    shippingAddress: {
      address: '456 Oak Ave',
      city: 'Los Angeles',
      postalCode: '90210',
      country: 'USA'
    },
    paymentMethod: 'Credit Card',
    paymentResult: {
      id: 'pay_456789123',
      status: 'paid',
      update_time: '2023-02-25T11:15:00Z'
    },
    taxPrice: 35.00,
    shippingPrice: 15.00,
    totalPrice: 399.98,
    isPaid: true,
    paidAt: '2023-02-25T11:15:00Z',
    isDelivered: false,
    deliveredAt: null,
    createdAt: '2023-02-25T11:00:00Z'
  }
];

// Helper function to simulate API delay
export const simulateApiDelay = (ms = 500) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Helper function to generate JWT-like token
export const generateMockToken = (user) => {
  return `mock_token_${user._id}_${Date.now()}`;
};

// Helper function to validate credentials
export const validateCredentials = (email, password) => {
  return mockUsers.find(user => user.email === email && user.password === password);
};

// Helper function to filter products
export const filterProducts = (products, filters) => {
  let filtered = [...products];
  
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(product => 
      product.name.toLowerCase().includes(searchLower) ||
      product.description.toLowerCase().includes(searchLower)
    );
  }
  
  if (filters.category) {
    filtered = filtered.filter(product => product.category === filters.category);
  }
  
  if (filters.minPrice) {
    filtered = filtered.filter(product => product.price >= parseFloat(filters.minPrice));
  }
  
  if (filters.maxPrice) {
    filtered = filtered.filter(product => product.price <= parseFloat(filters.maxPrice));
  }
  
  return filtered;
};

// Export the mutable arrays
export { mockUsers, mockProducts, mockOrders };
