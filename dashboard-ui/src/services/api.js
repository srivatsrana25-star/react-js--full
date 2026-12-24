import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL, timeout: 10000 });

export const getDashboardData = async () => {
  const [products, users] = await Promise.all([
    api.get('/products?limit=12'),
    api.get('/users?limit=12'),
  ]);
  return {
    products: products.data.products,
    users: users.data.users,
    totalProducts: products.data.total,
    totalUsers: users.data.total,
  };
};
