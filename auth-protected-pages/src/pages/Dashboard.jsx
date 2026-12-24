import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { profileRequest, UnauthorizedError } from '../services/authApi.js';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [message, setMessage] = useState('');

  const checkSession = async () => {
    setMessage('Checking…');
    try {
      await profileRequest();
      setMessage('Your session is valid.');
    } catch (err) {
      if (err instanceof UnauthorizedError) logout(err.message);
      else setMessage(err.message);
    }
  };

  return (
    <section className="box">
      <h1>Dashboard</h1>
      <p>Welcome, {user.firstName}. This page is protected.</p>
      <button onClick={checkSession}>Check session</button>
      <p role="status">{message}</p>
    </section>
  );
}
