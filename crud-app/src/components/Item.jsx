import Button from './Button.jsx';

export default function Item({ task, onEdit, onDelete }) {
  return (
    <li>
      <div>
        <h2>{task.title}</h2>
        {task.notes && <p>{task.notes}</p>}
      </div>
      <Button variant="plain" onClick={() => onEdit(task.id)}>Edit</Button>
      <Button variant="danger" onClick={() => onDelete(task.id)}>Delete</Button>
    </li>
  );
}
