import { useState } from 'react';
import BlogList from './components/BlogList.jsx';
import BlogDetail from './components/BlogDetail.jsx';
import { initialPosts } from './data.js';

export default function App() {
  const [posts] = useState(initialPosts);
  const [selectedId, setSelectedId] = useState(null);
  const selected = posts.find((p) => p.id === selectedId);

  return (
    <main>
      <h1>My blog</h1>
      {selected ? (
        <BlogDetail post={selected} onBack={() => setSelectedId(null)} />
      ) : (
        <BlogList posts={posts} onSelect={setSelectedId} />
      )}
    </main>
  );
}
