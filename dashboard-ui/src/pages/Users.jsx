import Card from '../components/Card.jsx';
import { useDashboard } from '../context/DashboardContext.jsx';

export default function Users() {
  const { users } = useDashboard().data;

  return (
    <div className="grid">
      {users.map((u) => (
        <Card key={u.id} title={`${u.firstName} ${u.lastName}`}>
          <p>{u.email}</p>
          <p>{u.company.title}</p>
        </Card>
      ))}
    </div>
  );
}
