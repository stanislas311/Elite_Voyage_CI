import axios from 'axios';
export const uploadImage = (formData) => api.post('/admin/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
});

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const adminLogin = (data) => api.post('/auth/login', data);

// Destinations
export const getDestinations = () => api.get('/admin/destinations');
export const createDestination = (data) => api.post('/admin/destinations', data);
export const updateDestination = (id, data) => api.put(`/admin/destinations/${id}`, data);
export const deleteDestination = (id) => api.delete(`/admin/destinations/${id}`);

// Demandes
export const getDemandes = () => api.get('/admin/demandes');
export const updateStatutDemande = (id, statut) => api.put(`/admin/demandes/${id}/statut`, { statut });

// Membres
export const getMembres = () => api.get('/admin/membres');

export default api;