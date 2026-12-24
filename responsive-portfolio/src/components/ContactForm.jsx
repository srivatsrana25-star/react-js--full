import { useState } from 'react';

const empty = { name: '', email: '', message: '' };

const validate = ({ name, email, message }) => {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email, like you@example.com.';
  if (message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.';
  return errors;
};

function Field({ label, name, error, as: Tag = 'input', ...props }) {
  return (
    <label>
      {label}
      <Tag name={name} aria-invalid={Boolean(error)} {...props} />
      {error && <span className="error" role="alert">{error}</span>}
    </label>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = ({ target: { name, value } }) => {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: undefined });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSent(true);
      setValues(empty);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field label="Name" name="name" value={values.name} error={errors.name} onChange={handleChange} />
      <Field label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={handleChange} />
      <Field label="Message" name="message" as="textarea" rows="5" value={values.message} error={errors.message} onChange={handleChange} />
      <button className="btn" type="submit">Send message</button>
      {sent && <p role="status">Your message passed validation. This demo does not send it anywhere.</p>}
    </form>
  );
}
