import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute() {
  const { user, checking } = useAuth();
  if (checking) return <p>Checking your session…</p>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
