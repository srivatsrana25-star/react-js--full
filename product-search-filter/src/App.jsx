import { useEffect, useState } from 'react';
import ProductList from './components/ProductList.jsx';
import SearchFilter from './components/SearchFilter.jsx';
import useProducts from './hooks/useProducts.js';

export default function App() {
  const { products, loading, error, retry } = useProducts();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [filtered, setFiltered] = useState([]);

  // Filter again whenever the data, search text or category changes
  useEffect(() => {
    const term = search.trim().toLowerCase();
    setFiltered(
      products.filter(
        (p) =>
          (category === 'all' || p.category === category) &&
          p.title.toLowerCase().includes(term)
      )
    );
  }, [products, search, category]);

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <main>
      <h1>Products</h1>
      {loading && <p className="status" role="status">Loading products…</p>}
      {!loading && error && (
        <div className="status" role="alert">
          <p>Could not load products: {error}</p>
          <button onClick={retry}>Try again</button>
        </div>
      )}
      {!loading && !error && (
        <>
          <SearchFilter search={search} onSearch={setSearch} category={category}
            onCategory={setCategory} categories={categories} />
          <p>{filtered.length} of {products.length} products</p>
          <ProductList products={filtered} />
        </>
      )}
    </main>
  );
}
