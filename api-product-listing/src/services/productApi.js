const API_URL = 'https://dummyjson.com/products?limit=24';

export const fetchProducts = async (signal) => {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) throw new Error(`Server returned ${response.status}`);
  const { products } = await response.json();
  return products;
};
