import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL, timeout: 10000 });

export const getProducts = (signal) =>
  api.get('/products?limit=24', { signal }).then((res) => res.data.products);

export const getProduct = (id, signal) =>
  api.get(`/products/${id}`, { signal }).then((res) => res.data);
