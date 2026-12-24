export default function Card({ title, value, children }) {
  return (
    <article className="card">
      <h2>{title}</h2>
      {value !== undefined && <p className="value">{value}</p>}
      {children}
    </article>
  );
}
