export default function Button({ variant = 'primary', type = 'button', ...props }) {
  return <button type={type} className={variant} {...props} />;
}
