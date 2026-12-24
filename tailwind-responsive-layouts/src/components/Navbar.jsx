import { memo, useState } from 'react';

const links = ['Home', 'Courses', 'Contact'];

function Navbar() {
  // State lives here, so opening the menu re-renders only the navbar
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 bg-white shadow">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between p-4">
        <a href="#home" className="text-xl font-bold text-teal-700">StudySpace</a>
        <button className="rounded border px-3 py-1 md:hidden" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-3 pt-3 md:flex md:w-auto md:flex-row md:gap-8 md:pt-0`}>
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)} className="hover:text-teal-700">{link}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default memo(Navbar);
