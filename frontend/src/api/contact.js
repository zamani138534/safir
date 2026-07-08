import api from './axios'

export const sendContactMessage = (payload) =>
  api.post('/core/contact/', payload).then((r) => r.data)
