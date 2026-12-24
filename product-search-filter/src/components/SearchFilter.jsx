import { useEffect, useRef } from 'react';

export default function SearchFilter({ search, onSearch, category, onCategory, categories }) {
  const searchRef = useRef(null);

  // Auto-focus the search box when it appears
  useEffect(() => {
    searchRef.current.focus();
  }, []);

  return (
    <div className="filters">
      <input ref={searchRef} type="search" value={search} onChange={(e) => onSearch(e.target.value)}
        placeholder="Search products" aria-label="Search products" />
      <select value={category} onChange={(e) => onCategory(e.target.value)} aria-label="Category">
        <option value="all">All categories</option>
        {categories.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
  );
}
