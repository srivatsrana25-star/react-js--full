import { useEffect, useRef, useState } from 'react';
import Button from './Button.jsx';
import Input from './Input.jsx';

export default function Form({ editing, onSave, onCancel }) {
  const [title, setTitle] = useState(''); // controlled input
  const [error, setError] = useState('');
  const titleRef = useRef(null); // used for focus
  const notesRef = useRef(null); // uncontrolled input

  // Runs on mount and whenever a different task is chosen for editing
  useEffect(() => {
    setTitle(editing?.title ?? '');
    notesRef.current.value = editing?.notes ?? '';
    setError('');
    titleRef.current.focus();
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Enter a task title.');
      titleRef.current.focus();
      return;
    }
    onSave({ title: title.trim(), notes: notesRef.current.value.trim() });
    setTitle('');
    setError('');
    notesRef.current.value = '';
    titleRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input label="Title" ref={titleRef} value={title} onChange={(e) => setTitle(e.target.value)} />
      <Input label="Notes (optional)" ref={notesRef} defaultValue="" />
      {error && <p className="error" role="alert">{error}</p>}
      <div className="row">
        <Button type="submit">{editing ? 'Update task' : 'Add task'}</Button>
        {editing && <Button variant="plain" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}
