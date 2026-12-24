import { getToken, isExpired } from './token.js';

const { VITE_API_BASE_URL, VITE_AUTH_LOGIN_PATH, VITE_AUTH_ME_PATH } = import.meta.env;

export class UnauthorizedError extends Error {}

export const loginRequest = async (username, password) => {
  const res = await fetch(VITE_API_BASE_URL + VITE_AUTH_LOGIN_PATH, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, expiresInMins: 30 }),
  });
  if (res.status === 400 || res.status === 401) throw new Error('Wrong username or password.');
  if (!res.ok) throw new Error('Login failed. Please try again.');
  return res.json();
};

export const profileRequest = async () => {
  const token = getToken();
  if (isExpired(token)) throw new UnauthorizedError('Your session has expired. Please log in again.');

  const res = await fetch(VITE_API_BASE_URL + VITE_AUTH_ME_PATH, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401 || res.status === 403) {
    throw new UnauthorizedError('You are not authorised. Please log in again.');
  }
  if (!res.ok) throw new Error('Could not load your profile.');
  return res.json();
};
