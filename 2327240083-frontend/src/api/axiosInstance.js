import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor: menyisipkan token JWT secara otomatis
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: menangani 401 Unauthorized & error server
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || '';

    // Abaikan auto-logout jika request berasal dari endpoint login/register
    const isAuthRequest =
      requestUrl.includes('/auth/login') || requestUrl.includes('/auth/register');

    if (status === 401 && !isAuthRequest) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.dispatchEvent(new Event('auth:unauthorized'));
    }

    return Promise.reject(error);
  }
);

export function getApiErrorMessage(error, fallback = 'Terjadi kesalahan pada server') {
  if (!error.response) {
    return 'Tidak dapat terhubung ke server API. Pastikan backend berjalan.';
  }
  const data = error.response.data;
  if (data?.detail && Array.isArray(data.detail) && data.detail.length > 0) {
    return `${data.message || fallback}: ${data.detail.join(', ')}`;
  }
  return data?.message || fallback;
}

export default axiosInstance;
