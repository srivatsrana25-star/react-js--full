import { memo } from 'react';

function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.role}</td>
      <td className="text-nowrap">
        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(user)}>Edit</button>
        <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(user.id)}>Delete</button>
      </td>
    </tr>
  );
}

export default memo(UserRow);
