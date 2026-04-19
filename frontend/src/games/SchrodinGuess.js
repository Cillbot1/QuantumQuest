import { useState } from "react";
import { startSchrodin, submitSchrodin } from "../api";

export default function SchrodinGuess() {
  const [probabilities, setProbabilities] = useState(null);
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [sessionStreak, setSessionStreak] = useState(0);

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

      if (data.correct) {
        setSessionStreak((prev) => prev + 1);
      } else {
        setSessionStreak(0);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  function retryRound() {
    setResult(null);
    setGuess("");
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="badge">Game</div>
        <h1>Schrodin-Guess</h1>
        <p>
          Learn how superposition and probability work before a quantum state is measured.
        </p>
      </section>

      <div className="card">
        <h2>Concept</h2>
        <p>
          This game is based on <strong>superposition</strong>. A quantum state can hold
          several possible outcomes at once, each with a different probability.
          When you measure it, you only get one result.
        </p>

        <h2>How to play</h2>
        <ul>
          <li>Start a round to generate probabilities for cups A, B and C.</li>
          <li>Choose the cup you think the state will collapse into.</li>
          <li>Press <strong>Observe</strong> to measure the result.</li>
          <li>Your streak increases with each correct answer and resets when you get one wrong.</li>
        </ul>
      </div>

      <div className="game-box">
        <p><strong>Session streak until loss:</strong> {sessionStreak}</p>

        <div className="inline-actions">
          <button onClick={handleStart}>Start new round</button>
          <button className="secondary" onClick={retryRound} disabled={!probabilities}>
            Retry round
          </button>
        </div>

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
          <p>Measured result: {result.result}</p>
          <p className={result.correct ? "success" : "warning"}>
            {result.correct ? "Correct" : "Wrong"}
          </p>
          <p>XP earned: {result.xp_earned}</p>
          <p>Total XP: {result.xp_total}</p>
          <p>Level: {result.level}</p>
          <p>Account streak: {result.streak}</p>
        </div>
      )}
    </div>
  );
}