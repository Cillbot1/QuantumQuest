import { useState } from "react";
import { startQuiz, submitQuiz } from "../api";

export default function Quiz() {
  const [level, setLevel] = useState(1);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loadingNextLevel, setLoadingNextLevel] = useState(false);

  async function loadLevel(targetLevel) {
    const data = await startQuiz(targetLevel);
    setQuestions(data.questions);
    setAnswers(new Array(data.questions.length).fill(null));
    setCurrentIndex(0);
    setResult(null);
    setFeedback("");
    setLevel(targetLevel);
  }

  async function handleStart() {
    try {
      setError("");
      await loadLevel(level);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAnswer(optionIndex) {
    if (!questions.length) return;

    const currentQuestion = questions[currentIndex];
    const correctIndex = currentQuestion.answer;

    if (optionIndex !== correctIndex) {
      setFeedback("Wrong answer. Try again.");
      return;
    }

    const updatedAnswers = [...answers];
    updatedAnswers[currentIndex] = optionIndex;
    setAnswers(updatedAnswers);
    setFeedback("Correct");

    const nextIndex = currentIndex + 1;

    if (nextIndex < questions.length) {
      setTimeout(() => {
        setFeedback("");
        setCurrentIndex(nextIndex);
      }, 400);
      return;
    }

    try {
      const data = await submitQuiz(level, updatedAnswers);
      setResult(data);

      if (data.passed && level < 10) {
        setLoadingNextLevel(true);

        setTimeout(async () => {
          try {
            const nextLevel = level + 1;
            await loadLevel(nextLevel);
          } catch (err) {
            setError(err.message);
          } finally {
            setLoadingNextLevel(false);
          }
        }, 1000);
      } else {
        setQuestions([]);
        setFeedback("");
      }
    } catch (err) {
      setError(err.message);
    }
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div className="container">
      <section className="hero">
        <div className="badge">Quiz</div>
        <h1>Progress through the lesson levels</h1>
        <p>Answer each question correctly to move through the level.</p>
      </section>

      <div className="card">
        <label>Level</label>
        <input
          type="number"
          min="1"
          max="10"
          value={level}
          onChange={(e) => setLevel(Number(e.target.value))}
        />
        <button onClick={handleStart}>Start quiz</button>
      </div>

      {error && <p className="error">{error}</p>}
      {feedback && (
        <p className={feedback === "Correct" ? "success" : "warning"}>
          {feedback}
        </p>
      )}

      {currentQuestion && (
        <div className="quiz-card">
          <p className="muted">
            Level {level} — Question {currentIndex + 1} of {questions.length}
          </p>

          <h3>{currentQuestion.question}</h3>

          {currentQuestion.options.map((option, optionIndex) => (
            <button
              key={optionIndex}
              className="quiz-option"
              onClick={() => handleAnswer(optionIndex)}
            >
              {option}
            </button>
          ))}
        </div>
      )}

      {loadingNextLevel && (
        <div className="card">
          <h2>Level complete</h2>
          <p className="success">Moving to level {level + 1}...</p>
        </div>
      )}

      {result && !loadingNextLevel && (
        <div className="card">
          <h2>Level result</h2>
          <p>
            Score: {result.score} / {result.total}
          </p>
          <p className={result.passed ? "success" : "warning"}>
            Passed: {result.passed ? "Yes" : "No"}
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