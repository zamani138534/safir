import api from './axios'

export const loginRequest = (username, password) =>
  api.post('/accounts/login/', { username, password }).then((r) => r.data)

export const registerRequest = (payload) =>
  api.post('/accounts/register/', payload).then((r) => r.data)

export const fetchProfile = () => api.get('/accounts/profile/').then((r) => r.data)

export const updateProfile = (payload) =>
  api.patch('/accounts/profile/', payload).then((r) => r.data)

export const fetchAllUsers = () => api.get('/accounts/admin/users/').then((r) => r.data)
