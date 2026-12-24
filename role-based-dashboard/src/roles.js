export const getRole = (user) => (user.role === 'admin' ? 'Admin' : 'User');

export const menu = {
  Admin: [['users', 'Manage users'], ['products', 'Products']],
  User: [['profile', 'Profile'], ['orders', 'Orders']],
};
