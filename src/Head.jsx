
import { useEffect, useState } from "react";

function Head() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <main className="app-shell counter-shell">
      <section className="counter-card">
        <p className="eyebrow">State operations</p>
        <h1>Counter</h1>
        <div className="counter-value" aria-live="polite">{count}</div>
        <div className="counter-actions">
          <button className="counter-button decrement" onClick={() => setCount(count - 1)}>
            Decrement
          </button>
          <button className="counter-button reset" onClick={() => setCount(0)}>
            Reset
          </button>
          <button className="counter-button increment" onClick={() => setCount(count + 1)}>
            Increment
          </button>
        </div>
      </section>
    </main>
  );
}

export default Head;
