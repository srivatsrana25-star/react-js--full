import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DashboardProvider } from './context/DashboardContext.jsx';
import Layout from './components/Layout.jsx';
import Overview from './pages/Overview.jsx';
import Products from './pages/Products.jsx';
import Users from './pages/Users.jsx';

export default function App() {
  return (
    <DashboardProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/dashboard" element={<Layout />}>
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<Overview />} />
            <Route path="products" element={<Products />} />
            <Route path="users" element={<Users />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard/overview" replace />} />
        </Routes>
      </BrowserRouter>
    </DashboardProvider>
  );
}
