import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getRole } from '../roles.js';

export default function RoleRoute({ allow }) {
  const { user } = useAuth();
  if (getRole(user) !== allow) {
    return (
      <div className="box" role="alert">
        <h1>403: Access denied</h1>
        <p>Your role does not allow you to open this page.</p>
      </div>
    );
  }
  return <Outlet />;
}
