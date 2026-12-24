import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';
import { getRole, menu } from '../roles.js';

export default function Layout() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const role = getRole(user);

  return (
    <div className="layout">
      <aside>
        {menu[role].map(([path, label]) => <NavLink key={path} to={path}>{label}</NavLink>)}
      </aside>
      <div>
        <header>
          <span>{user.firstName} ({role})</span>
          <button onClick={() => logout()}>Log out</button>
        </header>
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </div>
    </div>
  );
}
