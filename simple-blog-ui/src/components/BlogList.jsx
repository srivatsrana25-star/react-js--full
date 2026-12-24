import BlogCard from './BlogCard.jsx';

export default function BlogList({ posts, onSelect }) {
  return (
    <div className="list">
      {posts.map((post) => <BlogCard key={post.id} post={post} onSelect={onSelect} />)}
    </div>
  );
}
