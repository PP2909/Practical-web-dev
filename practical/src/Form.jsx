import { useState } from "react";

export default function Form() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <p>{name ? `Hello, ${name}!` : "Start typing..."}</p>
    </div>
  );
}