import { useState } from 'react';

export default function Home() {
  const [broken, setBroken] = useState(false);
  if (broken) throw new Error('This is a test error to show the Error Boundary.');

  return (
    <section className="box">
      <h1>Dashboard</h1>
      <p>Choose a section from the sidebar.</p>
      <button onClick={() => setBroken(true)}>Test error boundary</button>
    </section>
  );
}
