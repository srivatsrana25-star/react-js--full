import { useState } from 'react';
import Header from './components/Header.jsx';
import Banner from './components/Banner.jsx';
import ProductCard from './components/ProductCard.jsx';
import Footer from './components/Footer.jsx';
import { categories, banners, products } from './data.js';

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState([]);

  const visible = products.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      p.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const toggleCart = (id) =>
    setCart((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  return (
    <>
      <Header search={search} onSearch={setSearch} cartCount={cart.length} />
      <nav className="categories">
        {categories.map((c) => (
          <button key={c} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </nav>
      <main>
        <Banner slides={banners} />
        <h2 id="products">Deals for you</h2>
        {visible.length === 0 && <p>No products found. Try another search or category.</p>}
        <div className="grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} added={cart.includes(p.id)} onToggle={toggleCart} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
