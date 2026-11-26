import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState("");
  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button onClick={() => setSubmitted(name)}>Submit</button>
      {submitted && <p>Hello, {submitted}!</p>}
    </div>
  );
}

export default Form;