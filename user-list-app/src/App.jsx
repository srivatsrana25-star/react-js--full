import { useState } from 'react';
import UserCard from './components/UserCard.jsx';

const initialUsers = [
  { id: 1, name: 'Aarav Patel', email: 'aarav@example.com', active: true },
  { id: 2, name: 'Diya Shah', email: 'diya@example.com', active: false },
  { id: 3, name: 'Rohan Mehta', email: 'rohan@example.com', active: true },
  { id: 4, name: 'Isha Desai', email: 'isha@example.com', active: false },
];

export default function App() {
  const [users, setUsers] = useState(initialUsers);

  const toggleStatus = (id) =>
    setUsers((list) => list.map((u) => (u.id === id ? { ...u, active: !u.active } : u)));

  const removeUser = (id) => setUsers((list) => list.filter((u) => u.id !== id));

  return (
    <main>
      <h1>Users</h1>
      {users.length === 0 ? (
        <>
          <p>No users available</p>
          <button onClick={() => setUsers(initialUsers)}>Restore users</button>
        </>
      ) : (
        <ul>
          {users.map(({ id, ...user }) => (
            <UserCard key={id} {...user} onToggle={() => toggleStatus(id)} onRemove={() => removeUser(id)} />
          ))}
        </ul>
      )}
    </main>
  );
}
