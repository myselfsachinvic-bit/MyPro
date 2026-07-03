import client from './client'

export const bookAppointment = (payload) => client.post('/appointments', payload).then((r) => r.data)
export const myAppointments = () => client.get('/appointments/mine').then((r) => r.data)
export const shopQueue = (shopId) => client.get(`/appointments/shop/${shopId}/queue`).then((r) => r.data)
export const updateAppointmentStatus = (id, status) =>
  client.patch(`/appointments/${id}/status`, null, { params: { status } }).then((r) => r.data)
