import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import CardGrid from './components/CardGrid.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="bg-slate-100 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <CardGrid />
      </main>
      <Footer />
    </div>
  );
}
