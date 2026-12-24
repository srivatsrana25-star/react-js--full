import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <section className="box">
      <h1>Dashboard</h1>
      <p>Welcome, {user.firstName}. Only logged-in users can see this page.</p>
    </section>
  );
}
