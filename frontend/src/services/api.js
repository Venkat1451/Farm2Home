const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    console.log('Setting token:', token ? 'Token received' : 'Token cleared');
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
      console.log('Token saved to localStorage');
    } else {
      localStorage.removeItem('token');
      console.log('Token removed from localStorage');
    }
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    if (this.token) {
      config.headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, config);
      
      // Check if response is ok
      if (!response.ok) {
        // Try to parse error message from response
        let errorMessage = 'Something went wrong';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If JSON parsing fails, use status text
          errorMessage = response.statusText || errorMessage;
        }
        const error = new Error(errorMessage);
        error.response = { message: errorMessage, status: response.status };
        throw error;
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error:', error);
      if (!error.response) {
        error.message = 'Network error. Please check if the backend server is running on port 5000.';
        error.response = { message: error.message };
      }
      throw error;
    }
  }

  // Authentication endpoints
  async login(email, password) {
    try {
      console.log('Attempting login with:', { email, password: '***' });
      const data = await this.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      console.log('Login response:', data);
      if (data && data.token) {
        this.setToken(data.token);
        return {
          success: true,
          user: data.user || { email },
          token: data.token,
        };
      } else {
        console.error('Invalid response from server:', data);
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      console.error('Login API error:', error);
      throw error;
    }
  }

  async register(userData) {
    try {
      const data = await this.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      });

      if (data && data.token) {
        this.setToken(data.token);
        return {
          success: true,
          user: data.user || { email: userData.email },
          token: data.token,
        };
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      console.error('Registration API error:', error);
      throw error;
    }
  }

  async logout() {
    this.setToken(null);
  }

  async getCurrentUser() {
    try {
      if (!this.token) return null;
      return await this.request('/auth/me');
    } catch (error) {
      console.error('Error fetching current user:', error);
      this.setToken(null);
      return null;
    }
  }

  // Product endpoints
  async getProducts() {
    return this.request('/products');
  }

  async getAdminStats() {
    return this.request('/admin/stats');
  }

  async updateAdminProduct(id, productData) {
    return this.request(`/admin/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  }

  async deleteAdminProduct(id) {
    return this.request(`/admin/products/${id}`, {
      method: 'DELETE',
    });
  }

  async getAdminUsers() {
    return this.request('/admin/users');
  }

  async getAdminOrders() {
    return this.request('/admin/orders');
  }

  async updateOrderStatus(orderId, status) {
    return this.request(`/admin/orders/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async getAdminSupport() {
    return this.request('/admin/support');
  }

  async respondToSupport(ticketId, response) {
    return this.request(`/admin/support/${ticketId}/respond`, {
      method: 'PUT',
      body: JSON.stringify({ response }),
    });
  }

  async getProduct(id) {
    return this.request(`/products/${id}`);
  }

  async createProduct(productData) {
    return this.request('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  }

  async updateProduct(id, productData) {
    return this.request(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  }

  async deleteProduct(id) {
    return this.request(`/products/${id}`, {
      method: 'DELETE',
    });
  }

  // Cart endpoints
  async getCart() {
    return this.request('/cart');
  }

  async addToCart(productId, quantity) {
    return this.request('/cart', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    });
  }

  async updateCartItem(itemId, quantity) {
    return this.request(`/cart/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  }

  async removeFromCart(itemId) {
    return this.request(`/cart/${itemId}`, {
      method: 'DELETE',
    });
  }

  // Order endpoints
  async getOrders() {
    return this.request('/orders');
  }

  async createOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async cancelOrder(orderId) {
    return this.request(`/orders/${orderId}`, {
      method: 'DELETE',
    });
  }

  async getOrder(id) {
    return this.request(`/orders/${id}`);
  }

  // Support endpoints
  async getSupportTickets() {
    return this.request('/support');
  }

  async getSupportTicket(id) {
    return this.request(`/support/${id}`);
  }

  async createSupportTicket(ticketData) {
    return this.request('/support', {
      method: 'POST',
      body: JSON.stringify(ticketData),
    });
  }
}

const apiService = new ApiService();
export default apiService;
