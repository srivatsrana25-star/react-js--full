import ProductCard from './ProductCard.jsx';

export default function ProductList({ products }) {
  if (products.length === 0) return <p className="status">No products found.</p>;

  return (
    <div className="grid">
      {products.map(({ id, ...product }) => <ProductCard key={id} {...product} />)}
    </div>
  );
}
