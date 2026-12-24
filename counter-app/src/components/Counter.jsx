import { useState } from 'react';

export default function Counter({ limit = 10 }) {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <h1>Counter</h1>
      <p className={count > limit ? 'value over' : 'value'}>{count}</p>
      <div className="buttons">
        <button onClick={() => setCount((c) => c - 1)} disabled={count === 0}>Decrease</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setCount((c) => c + 1)}>Increase</button>
      </div>
      {count > limit && <p className="warning" role="alert">Warning: the value is above {limit}.</p>}
    </div>
  );
}
