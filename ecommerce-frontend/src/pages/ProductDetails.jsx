import { Link, useParams } from 'react-router-dom';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import useFetch from '../hooks/useFetch.js';
import { getProduct } from '../services/api.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { data, loading, error } = useFetch((signal) => getProduct(id, signal), id);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <article className="detail">
      <img src={data.thumbnail} alt={data.title} />
      <div>
        <Link to="/">Back to products</Link>
        <h1>{data.title}</h1>
        <p>{data.description}</p>
        <p>Rating: {data.rating} ★</p>
        <h2>${data.price.toFixed(2)}</h2>
        <button onClick={() => addToCart(data)}>Add to cart</button>
      </div>
    </article>
  );
}
