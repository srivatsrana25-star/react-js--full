import { NavLink, Outlet } from 'react-router-dom';
import { useDashboard } from '../context/DashboardContext.jsx';

export default function Layout() {
  const { data, error, reload } = useDashboard();

  return (
    <div className="layout">
      <aside>
        <strong>AdminPanel</strong>
        <nav>
          <NavLink to="overview">Overview</NavLink>
          <NavLink to="products">Products</NavLink>
          <NavLink to="users">Users</NavLink>
        </nav>
      </aside>
      <div>
        <header>
          <h1>Dashboard</h1>
          <button onClick={reload}>Refresh data</button>
        </header>
        <main>
          {error && <p className="error" role="alert">Could not load data: {error}. Press “Refresh data” to retry.</p>}
          {!data && !error && <p role="status">Loading dashboard…</p>}
          {data && <Outlet />}
        </main>
      </div>
    </div>
  );
}
