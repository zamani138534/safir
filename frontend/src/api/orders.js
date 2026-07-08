import api from './axios'

export const fetchMyOrders = (params = {}) => api.get('/orders/', { params }).then((r) => r.data)

export const fetchOrder = (id) => api.get(`/orders/${id}/`).then((r) => r.data)

// مرحله ۱: ثبت سفارش با اطلاعات JSON (بدون فایل)
export const createOrder = (payload) => api.post('/orders/', payload).then((r) => r.data)

// مرحله ۲: آپلود فایل طرح برای هر قلم سفارش که design_option آن 'upload' است
export const uploadDesignFile = (orderId, itemId, file) => {
  const formData = new FormData()
  formData.append('design_file', file)
  return api
    .patch(`/orders/${orderId}/items/${itemId}/design-file/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    .then((r) => r.data)
}

export const updateOrderStatus = (id, status) =>
  api.patch(`/orders/${id}/`, { status }).then((r) => r.data)

export const fetchAdminStats = () => api.get('/orders/admin/stats/').then((r) => r.data)
