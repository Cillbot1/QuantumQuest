export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <div className="badge">Quantum Quest</div>
        <h1>Learn quantum computing through quizzes, games and guided reading.</h1>
        <p>
          Build your understanding step by step with short lessons, interactive
          challenges and a progression system inspired by language-learning apps.
        </p>
      </section>

      <div className="grid grid-3">
        <div className="card">
          <h2>Learn</h2>
          <p>
            Read accessible explanations of qubits, superposition, measurement,
            entanglement, gates and circuits.
          </p>
        </div>

        <div className="card">
          <h2>Quiz</h2>
          <p>
            Work through structured levels, with checkpoint tests at key stages
            to strengthen retention.
          </p>
        </div>

        <div className="card">
          <h2>Games</h2>
          <p>
            Practise concepts using Schrodin-Guess, Entangle Match and Circuit
            Runner.
          </p>
        </div>
      </div>
    </div>
  );
}