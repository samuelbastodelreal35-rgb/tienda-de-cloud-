const API_BASE_URL = 'http://localhost:3000/api';

const CloudAPI = {
  async request(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      ...options
    });

    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status} en ${endpoint}`);
    }

    return response.json();
  },

  async fetchCloudStatus() {
    return this.request('/cloud/status');
  },

  async getInventory() {
    return this.request('/inventory');
  },

  async createProduct(product) {
    return this.request('/inventory', {
      method: 'POST',
      body: JSON.stringify(product)
    });
  },

  async getFiados() {
    return this.request('/fiados');
  },

  async getProviders() {
    return this.request('/providers');
  }
};