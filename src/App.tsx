// src/App.tsx
import { useState, useEffect } from "react";

export default function App() {
  const [count, setCount] = useState<number>(0);
  const inc = () => setCount((c) => c + 1);
  const dec = () => setCount((c) => c - 1);
  const reset = () => setCount(0);
  // (optional keyboard code here)
  return (/* same JSX as above, TSX compatible */);
}
