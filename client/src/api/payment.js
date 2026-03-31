import api from './axios.js';

export const createPaymentIntent = (paymentData) => api.post('/payment/create-intent', paymentData);
export const confirmPayment = (confirmData) => api.post('/payment/confirm', confirmData);
