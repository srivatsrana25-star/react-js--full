import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, title, price, thumbnail } = product;

  return (
    <article className="card">
      <Link to={`/product/${id}`}>
        <img src={thumbnail} alt="" />
        <h2>{title}</h2>
      </Link>
      <p>${price.toFixed(2)}</p>
      <button onClick={() => addToCart(product)}>Add to cart</button>
    </article>
  );
}
