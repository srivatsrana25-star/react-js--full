import { useEffect, useState } from 'react';
import Form from './components/Form.jsx';
import List from './components/List.jsx';

const KEY = 'crud-tasks';
const sampleTasks = [
  { id: 1, title: 'Finish React assignment', notes: 'Push the code to GitHub' },
  { id: 2, title: 'Revise Python basics', notes: '' },
];

const readTasks = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? sampleTasks;
  } catch {
    return sampleTasks;
  }
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const editing = tasks.find((t) => t.id === editingId) ?? null;

  // Mount: load the initial data (short delay to imitate a server)
  useEffect(() => {
    const timer = setTimeout(() => {
      setTasks(readTasks());
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Update: save and refresh the tab title whenever tasks change
  useEffect(() => {
    if (loading) return;
    document.title = `Tasks (${tasks.length})`;
    try {
      localStorage.setItem(KEY, JSON.stringify(tasks));
    } catch { /* storage unavailable */ }
  }, [tasks, loading]);

  const saveTask = (data) => {
    setTasks((list) =>
      editingId === null
        ? [...list, { id: Date.now(), ...data }]
        : list.map((t) => (t.id === editingId ? { ...t, ...data } : t))
    );
    setEditingId(null);
  };

  const deleteTask = (id) => {
    setTasks((list) => list.filter((t) => t.id !== id));
    if (id === editingId) setEditingId(null);
  };

  return (
    <main>
      <h1>Task manager</h1>
      {loading ? (
        <p role="status">Loading tasks…</p>
      ) : (
        <>
          <Form editing={editing} onSave={saveTask} onCancel={() => setEditingId(null)} />
          <List tasks={tasks} onEdit={setEditingId} onDelete={deleteTask} />
        </>
      )}
    </main>
  );
}
