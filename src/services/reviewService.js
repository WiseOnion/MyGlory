import { api } from './api';

export const reviewService = {
  getAll: (stylistId) => api.get(`/stylists/${stylistId}/reviews`),
  create: (reviewData) => api.post('/reviews', reviewData),
  update: (id, data) => api.put(`/reviews/${id}`, data),
  delete: (id) => api.delete(`/reviews/${id}`)
};