import { lazy, Suspense, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';

// Lazy loading: each page is split into its own file and loaded when needed
const Overview = lazy(() => import('./pages/Overview.jsx'));
const Users = lazy(() => import('./pages/Users.jsx'));

const initialUsers = [
  { id: 1, name: 'Aarav Patel', email: 'aarav@example.com', role: 'Admin' },
  { id: 2, name: 'Diya Shah', email: 'diya@example.com', role: 'Editor' },
  { id: 3, name: 'Rohan Mehta', email: 'rohan@example.com', role: 'Viewer' },
];

export default function App() {
  const [users, setUsers] = useState(initialUsers);

  return (
    <BrowserRouter>
      <div className="d-md-flex min-vh-100">
        <aside className="sidebar bg-dark p-3">
          <strong className="text-white fs-5">AdminPanel</strong>
          <nav className="nav nav-pills flex-md-column mt-3 gap-1">
            <NavLink className="nav-link" to="/" end>Overview</NavLink>
            <NavLink className="nav-link" to="/users">Users</NavLink>
          </nav>
        </aside>
        <div className="flex-grow-1 min-w-0">
          <header className="navbar bg-white border-bottom px-3">
            <span className="navbar-brand">Admin dashboard</span>
          </header>
          <main className="p-3">
            <Suspense fallback={<div className="spinner-border" role="status" aria-label="Loading" />}>
              <Routes>
                <Route path="/" element={<Overview users={users} />} />
                <Route path="/users" element={<Users users={users} setUsers={setUsers} />} />
                <Route path="*" element={<p>Page not found.</p>} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
