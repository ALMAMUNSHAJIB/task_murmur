import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // আপনার backend base URL
});

// Automatically attach X-User-Id header if logged in
api.interceptors.request.use((config) => {
  const userId = localStorage.getItem('userId');
  if (userId) {
    config.headers['X-User-Id'] = userId;
  }
  return config;
});

export default api;
