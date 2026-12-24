import { createContext, useContext, useEffect, useState } from 'react';
import { loginRequest, profileRequest, UnauthorizedError } from '../services/authApi.js';
import { clearToken, getExpiry, getToken, saveToken } from '../services/token.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [notice, setNotice] = useState('');

  const logout = (message = '') => {
    clearToken();
    setUser(null);
    setNotice(message);
  };

  // Restore the session after a refresh
  useEffect(() => {
    if (!getToken()) {
      setChecking(false);
      return;
    }
    profileRequest()
      .then(setUser)
      .catch((err) => {
        if (err instanceof UnauthorizedError) logout(err.message);
        else setNotice(err.message);
      })
      .finally(() => setChecking(false));
  }, []);

  // Log out automatically when the token expires
  useEffect(() => {
    if (!user) return;
    const timer = setTimeout(
      () => logout('Your session has expired. Please log in again.'),
      getExpiry(getToken()) - Date.now()
    );
    return () => clearTimeout(timer);
  }, [user]);

  const login = async (username, password) => {
    setNotice('');
    const { accessToken } = await loginRequest(username, password);
    saveToken(accessToken);
    setUser(await profileRequest());
  };

  return (
    <AuthContext.Provider value={{ user, checking, notice, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
