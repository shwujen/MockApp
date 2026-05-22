import axios from 'axios';

const api = axios.create({
  baseURL: '/',
  timeout: 10000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Note: We handle 401 in the component or a global auth provider to properly redirect
    // but the interceptor attaches the token.
    return Promise.reject(error);
  }
);

export default api;
