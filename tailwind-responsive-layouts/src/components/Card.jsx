import { memo } from 'react';

function Card({ title, text, saved, onToggle }) {
  return (
    <article className="flex flex-col rounded-xl bg-white p-6 shadow transition-shadow hover:shadow-lg">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 flex-1 text-slate-600">{text}</p>
      <button onClick={() => onToggle(title)} aria-pressed={saved}
        className={`mt-4 rounded-lg border border-teal-700 px-4 py-2 ${saved ? 'bg-teal-700 text-white' : 'text-teal-700'}`}>
        {saved ? 'Saved' : 'Save course'}
      </button>
    </article>
  );
}

// memo: only the card whose "saved" value changes re-renders
export default memo(Card);
