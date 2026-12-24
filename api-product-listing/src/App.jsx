import ProductList from './components/ProductList.jsx';
import useProducts from './hooks/useProducts.js';

export default function App() {
  const { products, loading, error, retry } = useProducts();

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
      {!loading && !error && <ProductList products={products} />}
    </main>
  );
}
