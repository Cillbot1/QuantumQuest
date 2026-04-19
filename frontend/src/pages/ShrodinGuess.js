import { useState } from "react";
import { startSchrodin, submitSchrodin } from "../api";

export default function SchrodinGuess() {
  const [probabilities, setProbabilities] = useState(null);
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleStart() {
    try {
      setError("");
      setResult(null);
      const data = await startSchrodin();
      setProbabilities(data.probabilities);
      setGuess("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubmit() {
    try {
      setError("");
      const data = await submitSchrodin(guess, probabilities);
      setResult(data);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="badge">Game</div>
        <h1>Schrodin-Guess</h1>
        <p>
          Read the probability distribution, choose a cup and observe the result.
        </p>
      </section>

      <div className="game-box">
        <button onClick={handleStart}>Start round</button>

        {error && <p className="error">{error}</p>}

        {probabilities && (
          <>
            <div className="divider" />
            <p>A: {probabilities.A}%</p>
            <p>B: {probabilities.B}%</p>
            <p>C: {probabilities.C}%</p>

            <div className="inline-actions">
              <button onClick={() => setGuess("A")}>Guess A</button>
              <button onClick={() => setGuess("B")}>Guess B</button>
              <button onClick={() => setGuess("C")}>Guess C</button>
            </div>

            <p className="muted">Current guess: {guess || "None selected"}</p>

            <button onClick={handleSubmit} disabled={!guess}>
              Observe
            </button>
          </>
        )}
      </div>

      {result && (
        <div className="card">
          <h2>Round result</h2>
          <p>Result: {result.result}</p>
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