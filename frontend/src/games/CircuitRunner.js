import { useState } from "react";
import { startCircuit, submitCircuit } from "../api";

export default function CircuitRunner() {
  const [round, setRound] = useState(null);
  const [sequence, setSequence] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [sessionStreak, setSessionStreak] = useState(0);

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
    setResult(null);
  }

  async function handleSubmit() {
    try {
      setError("");
      const data = await submitCircuit(sequence);
      setResult(data);

      if (data.correct) {
        setSessionStreak((prev) => prev + 1);
      } else {
        setSessionStreak(0);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="badge">Game</div>
        <h1>Circuit Runner</h1>
        <p>
          Learn that the order of quantum gates changes the behaviour of a circuit.
        </p>
      </section>

      <div className="card">
        <h2>Concept</h2>
        <p>
          This game is based on <strong>quantum gates and circuits</strong>. A quantum circuit
          is a sequence of operations applied to qubits, and the order matters.
        </p>

        <h2>How to play</h2>
        <ul>
          <li>Start a round to see the circuit goal and available gates.</li>
          <li>Build your circuit by pressing gates in the order you want.</li>
          <li>Submit the sequence to see whether it matches the target solution.</li>
          <li>Your session streak increases when you build the right sequence and resets on a wrong attempt.</li>
        </ul>
      </div>

      <div className="game-box">
        <p><strong>Session streak until loss:</strong> {sessionStreak}</p>

        <div className="inline-actions">
          <button onClick={handleStart}>Start new round</button>
          <button className="secondary" onClick={resetSequence} disabled={!round}>
            Retry round
          </button>
        </div>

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
          <p>Account streak: {result.streak}</p>
        </div>
      )}
    </div>
  );
}