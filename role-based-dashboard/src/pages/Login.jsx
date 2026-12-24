import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import useApi from '../hooks.js';

export default function Login() {
  const { user, login, notice } = useAuth();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const demoUser = useApi(import.meta.env.VITE_DEMO_USER_PATH).data?.users[0];

  // Once logged in, leave the login page
  if (user) return <Navigate to="/dashboard" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { username, password } = form;
    if (!username.trim() || !password) return setError('Enter your username and password.');
    setError('');
    setLoading(true);
    try {
      await login(username.trim(), password);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <form className="box" onSubmit={handleSubmit}>
      <h1>Log in</h1>
      <label>Username<input name="username" value={form.username} onChange={handleChange} /></label>
      <label>Password<input name="password" type="password" value={form.password} onChange={handleChange} /></label>
      {(error || notice) && <p className="error" role="alert">{error || notice}</p>}
      <button disabled={loading}>{loading ? 'Logging in…' : 'Log in'}</button>
      <small>Admin demo: emilys / emilyspass</small>
      {demoUser && <small>User demo: {demoUser.username} / {demoUser.password}</small>}
    </form>
  );
}
