import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API endpoints
export const endpoints = {
  // Prediction
  getPredictions: () => api.get('/predictions'),
  predictDemand: (data) => api.post('/predictions', data),

  // Geospatial
  getGeospatialData: () => api.get('/geospatial'),
  analyzeGeospatial: (data) => api.post('/geospatial', data),

  // Distribution
  getDistribution: () => api.get('/distribution'),
  updateDistribution: (data) => api.put('/distribution', data),

  // Data
  getAllData: () => api.get('/data'),
  uploadData: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/data/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
