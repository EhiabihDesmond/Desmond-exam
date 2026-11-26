import { useState } from "react";

function Toggle() {
  const [show, setShow] = useState(true);
  return (
    <div>
      {show && <p>Hello, World!</p>}
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
    </div>
  );
}

export default Toggle;
