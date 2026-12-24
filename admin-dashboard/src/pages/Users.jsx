import { useCallback, useState } from 'react';
import UserForm from '../components/UserForm.jsx';
import UserRow from '../components/UserRow.jsx';

export default function Users({ users, setUsers }) {
  const [editing, setEditing] = useState(null);

  // useCallback keeps these stable, so memoized rows do not re-render needlessly
  const handleEdit = useCallback((user) => setEditing(user), []);
  const handleDelete = useCallback((id) => {
    setUsers((list) => list.filter((u) => u.id !== id));
    setEditing((current) => (current?.id === id ? null : current));
  }, [setUsers]);
  const handleCancel = useCallback(() => setEditing(null), []);
  const handleSave = useCallback((data) => {
    setUsers((list) =>
      editing
        ? list.map((u) => (u.id === editing.id ? { ...data, id: editing.id } : u))
        : [...list, { ...data, id: Date.now() }]
    );
    setEditing(null);
  }, [editing, setUsers]);

  return (
    <>
      <UserForm editing={editing} onSave={handleSave} onCancel={handleCancel} />
      <div className="card table-responsive">
        <table className="table mb-0 align-middle">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map((u) => <UserRow key={u.id} user={u} onEdit={handleEdit} onDelete={handleDelete} />)}
            {users.length === 0 && <tr><td colSpan="4">No users yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
