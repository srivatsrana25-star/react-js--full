import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext.jsx';
import Home from './pages/Home.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';

function Header() {
  const { count } = useCart();
  return (
    <header>
      <Link to="/">Dukaan</Link>
      <Link to="/cart">Cart ({count})</Link>
    </header>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="*" element={<p className="status">Page not found.</p>} />
          </Routes>
        </main>
      </BrowserRouter>
    </CartProvider>
  );
}
