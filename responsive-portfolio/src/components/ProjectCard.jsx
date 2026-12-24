import { useState } from 'react';

export default function ProjectCard({ title, description, tech }) {
  const [showTech, setShowTech] = useState(false);

  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <button aria-expanded={showTech} onClick={() => setShowTech(!showTech)}>
        {showTech ? 'Hide tech used' : 'Show tech used'}
      </button>
      {showTech && <p>{tech.join(', ')}</p>}
    </article>
  );
}
