import { useState } from "react";
import { startEntangle, submitEntangle } from "../api";

export default function EntangleMatch() {
  const [state, setState] = useState(null);
  const [guessA, setGuessA] = useState("");
  const [guessB, setGuessB] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [sessionStreak, setSessionStreak] = useState(0);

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
    setGuessA("");
    setGuessB("");
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="badge">Game</div>
        <h1>Entangle Match</h1>
        <p>
          Practise the idea that entangled particles have linked outcomes.
        </p>
      </section>

      <div className="card">
        <h2>Concept</h2>
        <p>
          This game is based on <strong>entanglement</strong>. Two quantum particles can be
          linked so that their states must be described together rather than independently.
        </p>

        <h2>How to play</h2>
        <ul>
          <li>Start a round to create an entangled pair.</li>
          <li>Predict the state of particle A and particle B.</li>
          <li>Submit both guesses.</li>
          <li>Your session streak rises when both guesses are correct and resets after a wrong round.</li>
        </ul>
      </div>

      <div className="game-box">
        <p><strong>Session streak until loss:</strong> {sessionStreak}</p>

        <div className="inline-actions">
          <button onClick={handleStart}>Start new round</button>
          <button className="secondary" onClick={retryRound} disabled={!state}>
            Retry round
          </button>
        </div>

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
          <p>Account streak: {result.streak}</p>
        </div>
      )}
    </div>
  );
}