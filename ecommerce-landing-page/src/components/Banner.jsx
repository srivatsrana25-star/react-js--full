import { useState } from 'react';

export default function Banner({ slides }) {
  const [index, setIndex] = useState(0);
  const { title, text, color } = slides[index];
  const move = (step) => setIndex((index + step + slides.length) % slides.length);

  return (
    <section className="banner" style={{ background: color }}>
      <button aria-label="Previous offer" onClick={() => move(-1)}>‹</button>
      <div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <button aria-label="Next offer" onClick={() => move(1)}>›</button>
    </section>
  );
}
