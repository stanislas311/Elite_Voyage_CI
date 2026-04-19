import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Destinations
export const getDestinations = () => api.get('/destinations');
export const getDestination = (id) => api.get(`/destinations/${id}`);

// Demandes
export const createDemande = (data) => api.post('/demandes', data);

// Membres
export const registerMembre = (data) => api.post('/membres/register', data);
export const loginMembre = (data) => api.post('/membres/login', data);
export const forgotPassword = (data) => api.post('/membres/forgot-password', data);
export const resetPassword = (data) => api.post('/membres/reset-password', data);

export default api;