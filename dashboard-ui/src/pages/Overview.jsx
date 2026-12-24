import Card from '../components/Card.jsx';
import { useDashboard } from '../context/DashboardContext.jsx';

export default function Overview() {
  const { products, totalProducts, totalUsers } = useDashboard().data;
  const average = products.reduce((sum, p) => sum + p.price, 0) / products.length;

  return (
    <>
      <div className="grid">
        <Card title="Total products" value={totalProducts} />
        <Card title="Total users" value={totalUsers} />
        <Card title="Average price (sample)" value={`$${average.toFixed(2)}`} />
      </div>
      <div className="grid">
        <Card title="Sales chart"><div className="placeholder">Chart placeholder</div></Card>
        <Card title="Visitor chart"><div className="placeholder">Chart placeholder</div></Card>
      </div>
    </>
  );
}
