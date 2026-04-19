import { useState } from "react";
import { startEntangle, submitEntangle } from "../api";

export default function EntangleMatch() {
  const [state, setState] = useState(null);
  const [guessA, setGuessA] = useState("");
  const [guessB, setGuessB] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleStart() {
    try {
      setError("");
      setResult(null);
      const data = await startEntangle();
      setState(data);
      setGuessA("");
      setGuessB("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubmit() {
    try {
      setError("");
      const data = await submitEntangle(guessA, guessB, state.entangled_state);
      setResult(data);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="badge">Game</div>
        <h1>Entangle Match</h1>
        <p>Predict the linked states of two entangled particles.</p>
      </section>

      <div className="game-box">
        <button onClick={handleStart}>Start round</button>

        {error && <p className="error">{error}</p>}

        {state && (
          <>
            <div className="divider" />
            <p>Particle A: {state.particle_A}</p>
            <p>Particle B: {state.particle_B}</p>

            <label>Guess for particle A</label>
            <input value={guessA} onChange={(e) => setGuessA(e.target.value)} />

            <label>Guess for particle B</label>
            <input value={guessB} onChange={(e) => setGuessB(e.target.value)} />

            <button onClick={handleSubmit} disabled={!guessA || !guessB}>
              Submit guess
            </button>
          </>
        )}
      </div>

      {result && (
        <div className="card">
          <h2>Round result</h2>
          <p className={result.correct ? "success" : "warning"}>
            {result.correct ? "Correct" : "Wrong"}
          </p>
          <p>XP earned: {result.xp_earned}</p>
          <p>Total XP: {result.xp_total}</p>
          <p>Level: {result.level}</p>
          <p>Streak: {result.streak}</p>
        </div>
      )}
    </div>
  );
}