import Card from '../components/Card.jsx';
import { useDashboard } from '../context/DashboardContext.jsx';

export default function Products() {
  const { products } = useDashboard().data;

  return (
    <div className="grid">
      {products.map((p) => (
        <Card key={p.id} title={p.title}>
          <img src={p.thumbnail} alt="" />
          <p>${p.price} · Stock: {p.stock}</p>
        </Card>
      ))}
    </div>
  );
}
