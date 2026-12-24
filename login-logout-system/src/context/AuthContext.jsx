import { createContext, useContext, useEffect, useState } from 'react';
import { loginRequest, profileRequest } from '../services/authApi.js';

const AuthContext = createContext(null);
const KEY = 'token';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  // Restore the session after a page refresh by checking the saved token
  useEffect(() => {
    const token = sessionStorage.getItem(KEY);
    if (!token) {
      setChecking(false);
      return;
    }
    profileRequest(token)
      .then(setUser)
      .catch(() => sessionStorage.removeItem(KEY))
      .finally(() => setChecking(false));
  }, []);

  const login = async (username, password) => {
    const { accessToken } = await loginRequest(username, password);
    const profile = await profileRequest(accessToken);
    sessionStorage.setItem(KEY, accessToken);
    setUser(profile);
  };

  const logout = () => {
    sessionStorage.removeItem(KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, checking, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
