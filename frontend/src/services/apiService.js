import apiClient from './apiClient';

// ============= AUTH SERVICES =============

export const authService = {
  // Register new user
  register: async (userData) => {
    const response = await apiClient.post('/auth/register', userData);
    return response.data;
  },

  // Login user
  login: async (email, password) => {
    const response = await apiClient.post('/auth/login', { email, password });
    // Store tokens in localStorage
    if (response.data.data.jwtToken) {
      localStorage.setItem('jwtToken', response.data.data.jwtToken);
    }
    if (response.data.data.apiToken) {
      localStorage.setItem('apiToken', response.data.data.apiToken);
    }
    localStorage.setItem('user', JSON.stringify(response.data.data));
    return response.data;
  },

  // Get user profile
  getProfile: async () => {
    const response = await apiClient.get('/auth/profile');
    return response.data;
  },

  // Update user profile
  updateProfile: async (profileData) => {
    const response = await apiClient.put('/auth/profile', profileData);
    return response.data;
  },

  // Get API token
  getAPIToken: async () => {
    const response = await apiClient.get('/auth/api-token');
    return response.data;
  },

  // Regenerate API token
  regenerateAPIToken: async () => {
    const response = await apiClient.post('/auth/regenerate-api-token');
    if (response.data.data.apiToken) {
      localStorage.setItem('apiToken', response.data.data.apiToken);
    }
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('apiToken');
    localStorage.removeItem('user');
  }
};

// ============= ORDER SERVICES =============

export const orderService = {
  // Create new order
  createOrder: async (orderData) => {
    const response = await apiClient.post('/orders/create', orderData);
    return response.data;
  },

  // Get user's orders
  getOrders: async (page = 1, limit = 10, filters = {}) => {
    const params = {
      page,
      limit,
      ...filters
    };
    const response = await apiClient.get('/orders/list', { params });
    return response.data;
  },

  // Get single order
  getOrderById: async (orderId) => {
    const response = await apiClient.get(`/orders/${orderId}`);
    return response.data;
  },

  // Update order status
  updateOrderStatus: async (orderId, statusData) => {
    const response = await apiClient.put(
      `/orders/${orderId}/status`,
      statusData
    );
    return response.data;
  },

  // Cancel order
  cancelOrder: async (orderId) => {
    const response = await apiClient.post(`/orders/${orderId}/cancel`);
    return response.data;
  },

  // Admin: Get all orders
  getAllOrders: async (page = 1, limit = 10, filters = {}) => {
    const params = {
      page,
      limit,
      ...filters
    };
    const response = await apiClient.get('/orders/admin/all', { params });
    return response.data;
  },

  // Admin: Update payment status
  updatePaymentStatus: async (orderId, paymentStatusData) => {
    const response = await apiClient.put(
      `/orders/admin/${orderId}/payment-status`,
      paymentStatusData
    );
    return response.data;
  }
};

// ============= CONTACT SERVICES =============

export const contactService = {
  // Submit contact form
  submitContact: async (contactData) => {
    const response = await apiClient.post('/contact/submit', contactData);
    return response.data;
  }
};

export default {
  authService,
  orderService,
  contactService
};
