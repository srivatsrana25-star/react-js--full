import { memo } from 'react';

function Hero() {
  return (
    <section id="home" className="bg-teal-800 px-4 py-16 text-center text-white sm:py-24 lg:py-32">
      <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl xl:text-7xl">Learn at your own pace</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-teal-100">Short, practical courses for students who want to build real projects.</p>
      <a href="#courses" className="mt-8 inline-block rounded-lg bg-amber-300 px-6 py-3 font-semibold text-slate-900 hover:bg-amber-200">Browse courses</a>
    </section>
  );
}

export default memo(Hero);
