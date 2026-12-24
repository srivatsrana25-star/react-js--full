import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const blank = { name: '', email: '', role: '' };

export default function UserForm({ editing, onSave, onCancel }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: blank });

  // Fill the form when editing, clear it otherwise
  useEffect(() => {
    reset(editing ?? blank);
  }, [editing, reset]);

  const submit = (data) => {
    onSave(data);
    reset(blank);
  };

  const cls = (name, base = 'form-control') => `${base} ${errors[name] ? 'is-invalid' : ''}`;

  return (
    <form className="card card-body mb-3" onSubmit={handleSubmit(submit)} noValidate>
      <h2 className="h5">{editing ? 'Edit user' : 'Add user'}</h2>
      <div className="row g-2">
        <div className="col-md-4">
          <input className={cls('name')} placeholder="Name" aria-label="Name"
            {...register('name', { validate: (v) => v.trim() !== '' || 'Name is required' })} />
          <div className="invalid-feedback">{errors.name?.message}</div>
        </div>
        <div className="col-md-4">
          <input className={cls('email')} placeholder="Email" aria-label="Email" type="email"
            {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} />
          <div className="invalid-feedback">{errors.email?.message}</div>
        </div>
        <div className="col-md-4">
          <select className={cls('role', 'form-select')} aria-label="Role" {...register('role', { required: 'Choose a role' })}>
            <option value="">Select role</option>
            <option>Admin</option>
            <option>Editor</option>
            <option>Viewer</option>
          </select>
          <div className="invalid-feedback">{errors.role?.message}</div>
        </div>
      </div>
      <div className="mt-3">
        <button className="btn btn-primary me-2">{editing ? 'Update' : 'Add'}</button>
        {editing && <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
