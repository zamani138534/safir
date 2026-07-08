import api from './axios'

export const fetchCategories = () => api.get('/products/categories/').then((r) => r.data)

export const createCategory = (payload) => api.post('/products/categories/', payload).then((r) => r.data)

export const updateCategory = (slug, payload) =>
  api.patch(`/products/categories/${slug}/`, payload).then((r) => r.data)

export const deleteCategory = (slug) => api.delete(`/products/categories/${slug}/`)

export const fetchProducts = (params = {}) =>
  api.get('/products/', { params }).then((r) => r.data)

export const fetchProduct = (slug) => api.get(`/products/${slug}/`).then((r) => r.data)

export const createProduct = (formData) =>
  api.post('/products/', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data)

export const updateProduct = (slug, formData) =>
  api.patch(`/products/${slug}/`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data)

export const deleteProduct = (slug) => api.delete(`/products/${slug}/`)

export const addVariant = (slug, payload) =>
  api.post(`/products/${slug}/add_variant/`, payload).then((r) => r.data)

export const deleteVariant = (id) => api.delete(`/products/variants/${id}/`)
