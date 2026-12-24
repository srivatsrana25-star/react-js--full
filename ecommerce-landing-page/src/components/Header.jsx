export default function Header({ search, onSearch, cartCount }) {
  return (
    <header className="header">
      <a className="logo" href="/">Dukaan</a>
      <input
        type="search"
        placeholder="Search for products"
        aria-label="Search for products"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <div className="links">
        <a href="#products">Deals</a>
        <a href="#footer">Help</a>
        <span>Cart ({cartCount})</span>
      </div>
    </header>
  );
}
