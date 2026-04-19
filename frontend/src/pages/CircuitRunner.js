import { useState } from "react";
import { startCircuit, submitCircuit } from "../api";

export default function CircuitRunner() {
  const [round, setRound] = useState(null);
  const [sequence, setSequence] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleStart() {
    try {
      setError("");
      setResult(null);
      setSequence([]);
      const data = await startCircuit();
      setRound(data);
    } catch (err) {
      setError(err.message);
    }
  }

  function addGate(gate) {
    setSequence((prev) => [...prev, gate]);
  }

  function resetSequence() {
    setSequence([]);
  }

  async function handleSubmit() {
    try {
      setError("");
      const data = await submitCircuit(sequence);
      setResult(data);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="badge">Game</div>
        <h1>Circuit Runner</h1>
        <p>Build the correct gate sequence to meet the circuit goal.</p>
      </section>

      <div className="game-box">
        <button onClick={handleStart}>Start round</button>

        {error && <p className="error">{error}</p>}

        {round && (
          <>
            <div className="divider" />
            <p>{round.goal}</p>

            <h3>Available gates</h3>
            <div className="inline-actions">
              {round.available_gates.map((gate) => (
                <button key={gate} onClick={() => addGate(gate)}>
                  {gate}
                </button>
              ))}
            </div>

            <h3>Your sequence</h3>
            <p>{sequence.join(" → ") || "No gates selected yet."}</p>

            <div className="inline-actions">
              <button onClick={handleSubmit} disabled={sequence.length === 0}>
                Submit circuit
              </button>
              <button className="secondary" onClick={resetSequence}>
                Reset sequence
              </button>
            </div>
          </>
        )}
      </div>

      {result && (
        <div className="card">
          <h2>Round result</h2>
          <p className={result.correct ? "success" : "warning"}>
            {result.correct ? "Correct" : "Wrong"}
          </p>
          <p>Expected: {result.expected.join(" → ")}</p>
          <p>XP earned: {result.xp_earned}</p>
          <p>Total XP: {result.xp_total}</p>
          <p>Level: {result.level}</p>
          <p>Streak: {result.streak}</p>
        </div>
      )}
    </div>
  );
}