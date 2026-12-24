import { forwardRef } from 'react';

// forwardRef lets a parent attach a ref to the real <input>
const Input = forwardRef(function Input({ label, ...props }, ref) {
  return (
    <label>
      {label}
      <input ref={ref} {...props} />
    </label>
  );
});

export default Input;
