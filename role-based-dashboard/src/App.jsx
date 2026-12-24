import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import RoleRoute from './components/RoleRoute.jsx';
import Layout from './components/Layout.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import Profile from './pages/Profile.jsx';
import DataPage from './pages/DataPage.jsx';

const env = import.meta.env;

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Layout />}>
                <Route index element={<Home />} />
                <Route element={<RoleRoute allow="Admin" />}>
                  <Route path="users" element={<DataPage key="users" title="Manage users" path={env.VITE_USERS_PATH} field="users"
                    render={(u) => `${u.firstName} ${u.lastName} (${u.role})`} />} />
                  <Route path="products" element={<DataPage key="products" title="Products" path={env.VITE_PRODUCTS_PATH} field="products"
                    render={(p) => `${p.title}: $${p.price}`} />} />
                </Route>
                <Route element={<RoleRoute allow="User" />}>
                  <Route path="profile" element={<Profile />} />
                  <Route path="orders" element={<DataPage key="orders" title="Orders (sample data)" path={env.VITE_CARTS_PATH} field="carts"
                    render={(c) => `Order #${c.id}: ${c.totalProducts} items, $${c.total.toFixed(2)}`} />} />
                </Route>
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}
