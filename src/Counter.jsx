
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount((currentCount) => currentCount + 1)}>
        Increment
      </button>
      <button onClick={() => setCount((currentCount) => Math.max(0, currentCount - 1))}>
        Decrement
      </button>
      <p>{count % 2 === 0 ? "Count is even" : "Count is odd"}</p>
    </div>
  );
}

export default Counter;