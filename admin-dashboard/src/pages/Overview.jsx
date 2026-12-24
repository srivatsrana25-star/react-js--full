import StatCard from '../components/StatCard.jsx';

export default function Overview({ users }) {
  return (
    <div className="row g-3">
      <StatCard title="Total users" value={users.length} />
      <StatCard title="Admins" value={users.filter((u) => u.role === 'Admin').length} />
      <StatCard title="Editors" value={users.filter((u) => u.role === 'Editor').length} />
    </div>
  );
}
