import axios from 'axios';
import { Platform } from 'react-native';

// Android emulator utilise 10.0.2.2 pour accéder à l'hôte
// Sur un vrai appareil, utilisez l'IP locale de votre machine Kali
const getBaseURL = () => {
  // IP par défaut - CHANGEZ CELLE-CI par votre IP Kali locale
  return 'http://192.168.1.100:5000';
};

const api = axios.create({
  baseURL: getBaseURL(),
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export const taskService = {
  getAll: () => api.get('/tasks'),
  create: (task) => api.post('/tasks', task),
  update: (id, task) => api.put(`/tasks/${id}`, task),
  delete: (id) => api.delete(`/tasks/${id}`),
};

export default api;
