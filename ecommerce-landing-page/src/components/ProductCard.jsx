const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;

export default function ProductCard({ product, added, onToggle }) {
  const { id, name, price, mrp, rating, icon } = product;
  const off = Math.round(((mrp - price) / mrp) * 100);

  return (
    <article className="card">
      <div className="image" role="img" aria-label={name}>{icon}</div>
      <h3>{name}</h3>
      <span className="rating">{rating} ★</span>
      <p><strong>{rupees(price)}</strong> <s>{rupees(mrp)}</s> <span className="off">{off}% off</span></p>
      <button onClick={() => onToggle(id)}>{added ? 'Remove from cart' : 'Add to cart'}</button>
    </article>
  );
}
