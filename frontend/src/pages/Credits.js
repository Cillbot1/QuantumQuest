import { useEffect, useState } from "react";
import { fetchCredits } from "../api";

export default function Credits() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const result = await fetchCredits();
        setData(result);
      } catch (err) {
        setError(err.message);
      }
    }

    load();
  }, []);

  if (error) {
    return (
      <div className="container">
        <p className="error">{error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container">
        <p className="loading">Loading credits...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="badge">Credits</div>
        <h1>{data.app_name}</h1>
        <p>{data.description}</p>
      </section>

      <div className="grid grid-2">
        <div className="card">
          <h2>Technology</h2>
          <ul>
            {data.technology.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2>Games</h2>
          <ul>
            {data.games.map((game, index) => (
              <li key={index}>
                <strong>{game.name}</strong>: {game.purpose}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card">
        <h2>Learning sources</h2>
        <ul>
          {data.learning_sources.map((source, index) => (
            <li key={index}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}