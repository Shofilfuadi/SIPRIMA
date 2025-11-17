import axios from 'axios';

const API_BASE_URL = 'https://siprima.digitaltech.my.id/api/v1'; // URL API backend

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor untuk menambahkan token ke header jika ada
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Fungsi untuk login
export const login = async (email, password) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    console.log('Login response:', response.data); // Debug: lihat struktur response
    const token = response.data.token || response.data.access_token || response.data.data?.token;
    if (token) {
      localStorage.setItem('token', token);
      console.log('Token saved to localStorage:', token); // Debug: konfirmasi penyimpanan
    } else {
      console.warn('No token found in response');
    }
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

// Fungsi untuk refresh token
export const refreshToken = async () => {
  try {
    const response = await api.post('/auth/refresh');
    console.log('Refresh token response:', response.data);
    const token = response.data.token || response.data.access_token || response.data.data?.token;
    if (token) {
      localStorage.setItem('token', token);
      console.log('Token refreshed and saved to localStorage:', token);
    } else {
      console.warn('No token found in refresh response');
    }
    return response.data;
  } catch (error) {
    console.error('Error refreshing token:', error);
    throw error;
  }
};

// Fungsi untuk mendapatkan data pengguna saat ini
export const getMe = async () => {
  try {
    const response = await api.get('/auth/me');
    return response.data;
  } catch (error) {
    console.error('Error fetching user data:', error);
    throw error;
  }
};

// Fungsi untuk mendapatkan assets
export const getAssets = async () => {
  try {
    const response = await api.get('/assets');
    return response.data;
  } catch (error) {
    console.error('Error fetching assets:', error);
    throw error;
  }
};

// Fungsi untuk menambahkan asset
export const addAsset = async (assetData) => {
  try {
    const response = await api.post('/assets', assetData);
    return response.data;
  } catch (error) {
    console.error('Error adding asset:', error);
    throw error;
  }
};

// Fungsi untuk mendapatkan risks
export const getRisks = async () => {
  try {
    const response = await api.get('/risks');
    return response.data;
  } catch (error) {
    console.error('Error fetching risks:', error);
    throw error;
  }
};

// Fungsi untuk menambahkan risk
export const addRisk = async (riskData) => {
  try {
    const response = await api.post('/risks', riskData);
    return response.data;
  } catch (error) {
    console.error('Error adding risk:', error);
    throw error;
  }
};
