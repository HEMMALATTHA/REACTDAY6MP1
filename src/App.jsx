import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(0);

  return (
    <main style={styles.container}>
      <section style={styles.card} aria-label="Counter">
        <h1 style={styles.title}>Counter</h1>

        <div style={styles.value} aria-live="polite" aria-atomic="true">
          {count}
        </div>

        <div style={styles.row}>
          <button
            onClick={decrement}
            aria-label="Decrease value"
            style={styles.button}
          >
            −
          </button>
          <button
            onClick={reset}
            aria-label="Reset value"
            style={styles.button}
          >
            Reset
          </button>
          <button
            onClick={increment}
            aria-label="Increase value"
            style={styles.button}
          >
            +
          </button>
        </div>

        <p style={styles.hint}>
          Tip: Use <kbd>←</kbd> to decrease, <kbd>→</kbd> to increase, and{" "}
          <kbd>0</kbd> to reset.
        </p>
      </section>
    </main>
  );
}

const styles = {
  container: {
    minHeight: "100dvh",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg,#f7f7fb,#eef4ff)",
    padding: "2rem",
  },
  card: {
    width: "min(90vw, 420px)",
    background: "#fff",
    borderRadius: "1.25rem",
    boxShadow: "0 10px 30px rgba(0,0,0,.08)",
    padding: "2rem",
    textAlign: "center",
  },
  title: { margin: 0, fontSize: "1.75rem" },
  value: {
    margin: "1rem 0 1.5rem",
    fontSize: "4rem",
    lineHeight: 1,
    fontWeight: 700,
  },
  row: { display: "flex", gap: ".75rem", justifyContent: "center" },
  button: {
    appearance: "none",
    border: "1px solid #e5e7eb",
    padding: ".7rem 1rem",
    borderRadius: ".8rem",
    fontSize: "1rem",
    cursor: "pointer",
    background: "#f9fafb",
    transition: "transform .06s ease, background .2s",
  },
  hint: { color: "#6b7280", fontSize: ".9rem", marginTop: "1rem" },
};
