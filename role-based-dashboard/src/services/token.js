const KEY = 'jwt';

// Reads the "exp" claim. This is a basic check; only the server can verify a token.
export const getExpiry = (token) => {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64)).exp * 1000 || 0;
  } catch {
    return 0;
  }
};

export const isExpired = (token) => !token || Date.now() >= getExpiry(token);
export const getToken = () => localStorage.getItem(KEY);
export const saveToken = (token) => localStorage.setItem(KEY, token);
export const clearToken = () => localStorage.removeItem(KEY);
