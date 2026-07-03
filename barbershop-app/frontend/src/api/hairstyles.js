import client from './client'

export const listHairStyles = (category) =>
  client.get('/hairstyles', { params: category ? { category } : {} }).then((r) => r.data)
