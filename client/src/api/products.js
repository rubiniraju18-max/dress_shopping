import api from './axios.js';

export const getProducts = (params) => api.get('/products', { params });
export const getProductById = (id) => api.get(`/products/${id}`);
export const createProduct = (productData) => api.post('/products', productData);
export const updateProduct = (id, productData) => api.put(`/products/${id}`, productData);
export const deleteProduct = (id) => api.delete(`/products/${id}`);
export const uploadProductImage = (formData) => api.post('/products/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
