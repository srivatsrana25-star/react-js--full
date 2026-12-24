import { memo } from 'react';

function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 px-4 py-10 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        <div><h4 className="font-bold text-white">StudySpace</h4><p>A demo project for learning.</p></div>
        <div><h4 className="font-bold text-white">Contact</h4><p>hello@example.com</p></div>
        <div><h4 className="font-bold text-white">Hours</h4><p>Monday to Friday</p></div>
      </div>
    </footer>
  );
}

export default memo(Footer);
