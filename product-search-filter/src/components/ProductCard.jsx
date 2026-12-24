export default function ProductCard({ title, thumbnail, category, price, rating }) {
  return (
    <article className="card">
      <img src={thumbnail} alt={title} loading="lazy" />
      <small>{category}</small>
      <h2>{title}</h2>
      <p><strong>${price.toFixed(2)}</strong> <span>{rating} ★</span></p>
    </article>
  );
}
