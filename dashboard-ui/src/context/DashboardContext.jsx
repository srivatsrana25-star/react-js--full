import { createContext, useContext, useEffect, useState } from 'react';
import { getDashboardData } from '../services/api.js';

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const load = () => {
    setError('');
    getDashboardData().then(setData).catch((err) => setError(err.message));
  };

  useEffect(load, []);

  return (
    <DashboardContext.Provider value={{ data, error, reload: load }}>
      {children}
    </DashboardContext.Provider>
  );
}

export const useDashboard = () => useContext(DashboardContext);
