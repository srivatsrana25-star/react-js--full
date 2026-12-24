import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { items, total, changeQty, removeItem } = useCart();

  if (items.length === 0) {
    return <p className="status">Your cart is empty. <Link to="/">Browse products</Link></p>;
  }

  return (
    <>
      <h1>Your cart</h1>
      {items.map(({ id, title, price, thumbnail, qty }) => (
        <div className="line" key={id}>
          <img src={thumbnail} alt="" />
          <span>{title}<br />${(price * qty).toFixed(2)}</span>
          <button aria-label={`Decrease ${title}`} onClick={() => changeQty(id, -1)}>−</button>
          <b>{qty}</b>
          <button aria-label={`Increase ${title}`} onClick={() => changeQty(id, 1)}>+</button>
          <button onClick={() => removeItem(id)}>Remove</button>
        </div>
      ))}
      <h2>Total: ${total.toFixed(2)}</h2>
    </>
  );
}
