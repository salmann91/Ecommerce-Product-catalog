import {
  mockUsers,
  mockProducts,
  mockCategories,
  mockOrders,
  simulateApiDelay,
  generateMockToken,
  validateCredentials,
  filterProducts
} from './mockData';

// Mock API implementation
class MockAPI {
  constructor() {
    this.baseURL = '/api';
  }

  // Simulate axios-like response structure
  createResponse(data, status = 200) {
    return {
      data,
      status,
      statusText: 'OK',
      headers: {},
      config: {}
    };
  }

  // Simulate axios-like error structure
  createError(message, status = 400) {
    const error = new Error(message);
    error.response = {
      data: { message },
      status,
      statusText: 'Bad Request',
      headers: {},
      config: {}
    };
    return error;
  }

  async get(url, config = {}) {
    await simulateApiDelay();
    
    // Handle different endpoints
    if (url === '/products') {
      const params = config.params || {};
      const filteredProducts = filterProducts(mockProducts, params);
      
      // Simulate pagination
      const page = parseInt(params.page) || 1;
      const limit = parseInt(params.limit) || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
      
      return this.createResponse({
        products: paginatedProducts,
        totalPages: Math.ceil(filteredProducts.length / limit),
        currentPage: page,
        total: filteredProducts.length
      });
    }
    
    if (url === '/products/categories/list') {
      return this.createResponse(mockCategories);
    }
    
    if (url === '/orders/my-orders') {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        throw this.createError('Unauthorized', 401);
      }
      
      const userOrders = mockOrders.filter(order => order.user === user._id);
      return this.createResponse(userOrders);
    }
    
    if (url.startsWith('/products/') && url !== '/products/categories/list') {
      const productId = url.split('/')[2];
      const product = mockProducts.find(p => p._id === productId);
      
      if (!product) {
        throw this.createError('Product not found', 404);
      }
      
      return this.createResponse(product);
    }
    
    throw this.createError('Endpoint not found', 404);
  }

  async post(url, data) {
    await simulateApiDelay();
    
    if (url === '/auth/login') {
      const { email, password } = data;
      const user = validateCredentials(email, password);
      
      if (!user) {
        throw this.createError('Invalid credentials', 401);
      }
      
      const token = generateMockToken(user);
      const { password: _, ...userWithoutPassword } = user;
      
      return this.createResponse({
        token,
        user: userWithoutPassword
      });
    }
    
    if (url === '/auth/register') {
      const { name, email, password, role = 'user' } = data;
      
      // Check if user already exists
      const existingUser = mockUsers.find(user => user.email === email);
      if (existingUser) {
        throw this.createError('User already exists', 400);
      }
      
      // Create new user
      const newUser = {
        _id: (mockUsers.length + 1).toString(),
        name,
        email,
        password,
        role,
        createdAt: new Date().toISOString()
      };
      
      mockUsers.push(newUser);
      const token = generateMockToken(newUser);
      const { password: _, ...userWithoutPassword } = newUser;
      
      return this.createResponse({
        token,
        user: userWithoutPassword
      });
    }
    
    if (url === '/products') {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user || user.role !== 'admin') {
        throw this.createError('Unauthorized', 401);
      }
      
      const newProduct = {
        _id: (mockProducts.length + 1).toString(),
        ...data,
        rating: 0,
        numReviews: 0,
        createdAt: new Date().toISOString()
      };
      
      mockProducts.push(newProduct);
      return this.createResponse(newProduct);
    }
    
    if (url === '/orders') {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        throw this.createError('Unauthorized', 401);
      }
      
      const newOrder = {
        _id: (mockOrders.length + 1).toString(),
        user: user._id,
        ...data,
        isPaid: false,
        paidAt: null,
        isDelivered: false,
        deliveredAt: null,
        createdAt: new Date().toISOString()
      };
      
      mockOrders.push(newOrder);
      return this.createResponse(newOrder);
    }
    
    throw this.createError('Endpoint not found', 404);
  }

  async put(url, data) {
    await simulateApiDelay();
    
    if (url.startsWith('/products/')) {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user || user.role !== 'admin') {
        throw this.createError('Unauthorized', 401);
      }
      
      const productId = url.split('/')[2];
      const productIndex = mockProducts.findIndex(p => p._id === productId);
      
      if (productIndex === -1) {
        throw this.createError('Product not found', 404);
      }
      
      mockProducts[productIndex] = {
        ...mockProducts[productIndex],
        ...data,
        _id: productId
      };
      
      return this.createResponse(mockProducts[productIndex]);
    }
    
    throw this.createError('Endpoint not found', 404);
  }

  async delete(url) {
    await simulateApiDelay();
    
    if (url.startsWith('/products/')) {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user || user.role !== 'admin') {
        throw this.createError('Unauthorized', 401);
      }
      
      const productId = url.split('/')[2];
      const productIndex = mockProducts.findIndex(p => p._id === productId);
      
      if (productIndex === -1) {
        throw this.createError('Product not found', 404);
      }
      
      mockProducts.splice(productIndex, 1);
      return this.createResponse({ message: 'Product deleted successfully' });
    }
    
    throw this.createError('Endpoint not found', 404);
  }
}

// Create axios-like interface
const api = new MockAPI();

// Add interceptors for compatibility
api.interceptors = {
  request: {
    use: (fn) => {
      // Store request interceptor
      api._requestInterceptor = fn;
    }
  },
  response: {
    use: (successFn, errorFn) => {
      // Store response interceptors
      api._responseSuccessInterceptor = successFn;
      api._responseErrorInterceptor = errorFn;
    }
  }
};

// Set up default request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      // Create a new config object to avoid modifying the original
      const newConfig = { ...config };
      newConfig.headers = { ...newConfig.headers };
      newConfig.headers.Authorization = `Bearer ${token}`;
      return newConfig;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Set up default response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Override methods to use interceptors
const originalGet = api.get.bind(api);
const originalPost = api.post.bind(api);
const originalPut = api.put.bind(api);
const originalDelete = api.delete.bind(api);

api.get = async function(url, config = {}) {
  try {
    // Apply request interceptor
    let processedConfig = config;
    if (api._requestInterceptor) {
      processedConfig = api._requestInterceptor(config) || config;
    }
    
    const response = await originalGet(url, processedConfig);
    
    // Apply response success interceptor
    if (api._responseSuccessInterceptor) {
      return api._responseSuccessInterceptor(response);
    }
    
    return response;
  } catch (error) {
    // Apply response error interceptor
    if (api._responseErrorInterceptor) {
      return api._responseErrorInterceptor(error);
    }
    
    // Handle 401 errors
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    throw error;
  }
};

api.post = async function(url, data) {
  try {
    let config = { data };
    
    // Apply request interceptor
    if (api._requestInterceptor) {
      config = api._requestInterceptor(config) || config;
    }
    
    const response = await originalPost(url, data);
    
    // Apply response success interceptor
    if (api._responseSuccessInterceptor) {
      return api._responseSuccessInterceptor(response);
    }
    
    return response;
  } catch (error) {
    // Apply response error interceptor
    if (api._responseErrorInterceptor) {
      return api._responseErrorInterceptor(error);
    }
    
    // Handle 401 errors
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    throw error;
  }
};

api.put = async function(url, data) {
  try {
    let config = { data };
    
    // Apply request interceptor
    if (api._requestInterceptor) {
      config = api._requestInterceptor(config) || config;
    }
    
    const response = await originalPut(url, data);
    
    // Apply response success interceptor
    if (api._responseSuccessInterceptor) {
      return api._responseSuccessInterceptor(response);
    }
    
    return response;
  } catch (error) {
    // Apply response error interceptor
    if (api._responseErrorInterceptor) {
      return api._responseErrorInterceptor(error);
    }
    
    // Handle 401 errors
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    throw error;
  }
};

api.delete = async function(url) {
  try {
    let config = {};
    
    // Apply request interceptor
    if (api._requestInterceptor) {
      config = api._requestInterceptor(config) || config;
    }
    
    const response = await originalDelete(url);
    
    // Apply response success interceptor
    if (api._responseSuccessInterceptor) {
      return api._responseSuccessInterceptor(response);
    }
    
    return response;
  } catch (error) {
    // Apply response error interceptor
    if (api._responseErrorInterceptor) {
      return api._responseErrorInterceptor(error);
    }
    
    // Handle 401 errors
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    throw error;
  }
};

export default api;