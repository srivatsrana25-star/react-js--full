import { useCallback, useState } from 'react';
import Card from './Card.jsx';

const courses = [
  { title: 'HTML and CSS', text: 'Build pages that look good on any screen.' },
  { title: 'JavaScript', text: 'Add behaviour and handle user events.' },
  { title: 'ReactJS', text: 'Create reusable components and manage state.' },
  { title: 'Python', text: 'Learn the basics through small programs.' },
  { title: 'Git and GitHub', text: 'Track your changes and share your code.' },
  { title: 'APIs', text: 'Fetch and display data from the web.' },
  { title: 'Databases', text: 'Store and query information.' },
  { title: 'Deployment', text: 'Put your project online for others to use.' },
];

export default function CardGrid() {
  const [saved, setSaved] = useState([]);

  const toggle = useCallback((title) => {
    setSaved((list) => (list.includes(title) ? list.filter((t) => t !== title) : [...list, title]));
  }, []);

  return (
    <section id="courses" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12">
      <h2 className="mb-6 text-3xl font-bold">Courses</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map((c) => <Card key={c.title} {...c} saved={saved.includes(c.title)} onToggle={toggle} />)}
      </div>
    </section>
  );
}
