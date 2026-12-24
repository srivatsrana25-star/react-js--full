import ProductCard from '../components/ProductCard.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import useFetch from '../hooks/useFetch.js';
import { getProducts } from '../services/api.js';

export default function Home() {
  const { data, loading, error } = useFetch(getProducts, 'all');

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="grid">
      {data.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
