export default function BlogCard({ post, onSelect }) {
  const { id, title, date, summary } = post;

  return (
    <article className="card">
      <h2>{title}</h2>
      <small>{date}</small>
      <p>{summary}</p>
      <button onClick={() => onSelect(id)}>Read post</button>
    </article>
  );
}
