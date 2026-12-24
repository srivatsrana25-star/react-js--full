export default function BlogDetail({ post, onBack }) {
  const { title, author, date, content } = post;

  return (
    <article className="card">
      <button onClick={onBack}>Back to all posts</button>
      <h2>{title}</h2>
      <small>By {author}, {date}</small>
      {content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </article>
  );
}
