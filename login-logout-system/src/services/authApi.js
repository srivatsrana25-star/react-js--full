const { VITE_AUTH_LOGIN_URL, VITE_AUTH_ME_URL } = import.meta.env;

export const loginRequest = async (username, password) => {
  const res = await fetch(VITE_AUTH_LOGIN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (res.status === 400) throw new Error('Wrong username or password.');
  if (!res.ok) throw new Error('Login failed. Please try again.');
  return res.json();
};

export const profileRequest = async (token) => {
  const res = await fetch(VITE_AUTH_ME_URL, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error('Your session has expired.');
  return res.json();
};
