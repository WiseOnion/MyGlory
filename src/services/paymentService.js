import { api } from './api';

export const paymentService = {
  processPayment: (paymentData) => api.post('/payments', paymentData),
  getPaymentHistory: () => api.get('/payments'),
  refund: (paymentId) => api.post(`/payments/${paymentId}/refund`)
};