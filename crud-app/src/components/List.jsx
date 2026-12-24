import Item from './Item.jsx';

export default function List({ tasks, ...handlers }) {
  if (tasks.length === 0) return <p>No tasks yet. Add one using the form.</p>;

  return (
    <ul>
      {tasks.map((task) => <Item key={task.id} task={task} {...handlers} />)}
    </ul>
  );
}
