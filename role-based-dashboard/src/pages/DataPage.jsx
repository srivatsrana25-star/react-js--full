import useApi from '../hooks.js';

export default function DataPage({ title, path, field, render }) {
  const { data, error } = useApi(path);

  return (
    <section className="box">
      <h1>{title}</h1>
      {error && <p className="error" role="alert">{error}</p>}
      {!data && !error && <p>Loading…</p>}
      {data && <ul>{data[field].map((item) => <li key={item.id}>{render(item)}</li>)}</ul>}
    </section>
  );
}
