export default function UserCard({ name, email, active, onToggle, onRemove }) {
  return (
    <li className={active ? 'user active' : 'user'}>
      <div>
        <h2>{name}</h2>
        <p>{email}</p>
        <strong>{active ? 'Active' : 'Inactive'}</strong>
      </div>
      <button onClick={onToggle}>{active ? 'Deactivate' : 'Activate'}</button>
      <button className="remove" onClick={onRemove}>Remove</button>
    </li>
  );
}
