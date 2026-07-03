import client from './client'

export const listShops = () => client.get('/shops').then((r) => r.data)
export const myShops = () => client.get('/shops/mine').then((r) => r.data)
export const createShop = (payload) => client.post('/shops', payload).then((r) => r.data)
export const listOfferings = (shopId) => client.get(`/shops/${shopId}/offerings`).then((r) => r.data)
export const addOffering = (shopId, payload) =>
  client.post(`/shops/${shopId}/offerings`, payload).then((r) => r.data)
