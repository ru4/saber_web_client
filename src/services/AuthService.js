import axios from 'axios';

import api from './api';

export default {
  login(credentials) {
    return api.post('/api/auth/login/', credentials);
  },

  verifyTotp(data) {
    return api.post('/api/auth/totp/verify/', data);
  },

  setupTotp(pre_auth_token) {
    // Using params object is cleaner than string interpolation for queries
    return api.get('/api/auth/totp/setup/', {
      params: { pre_auth_token }
    });
  },

  confirmTotpSetup(data) {
    return api.post('/api/auth/totp/setup/', data);
  },

  logout(refresh_token) {
    return api.post('/api/auth/logout/', { refresh: refresh_token });
  },

  refreshToken(refresh_token) {
    return axios.post(
      `${import.meta.env.VITE_API_URL}/api/auth/token/refresh/`,
      { refresh: refresh_token }
    );
  }
};