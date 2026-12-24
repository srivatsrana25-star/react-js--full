import { useState } from 'react';

const links = ['home', 'about', 'skills', 'projects', 'contact'];

export default function Navbar({ name, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <a className="logo" href="#home">{name}</a>
      <nav className={open ? 'menu open' : 'menu'}>
        {links.map((link) => (
          <a key={link} href={`#${link}`} onClick={() => setOpen(false)}>
            {link[0].toUpperCase() + link.slice(1)}
          </a>
        ))}
      </nav>
      <div className="controls">
        <button onClick={onToggleTheme}>{theme === 'light' ? 'Dark' : 'Light'} mode</button>
        <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
