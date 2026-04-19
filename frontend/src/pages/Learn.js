import { useEffect, useState } from "react";
import { fetchLearnTopics, fetchLearnTopic } from "../api";

export default function Learn() {
  const [topics, setTopics] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTopics() {
      try {
        const data = await fetchLearnTopics();
        setTopics(data);
        if (data.length > 0) {
          setSelectedId(data[0].id);
        }
      } catch (err) {
        setError(err.message);
      }
    }

    loadTopics();
  }, []);

  useEffect(() => {
    async function loadTopic() {
      if (!selectedId) return;

      try {
        const data = await fetchLearnTopic(selectedId);
        setSelectedTopic(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadTopic();
  }, [selectedId]);

  if (error) {
    return (
      <div className="container">
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="badge">Learn</div>
        <h1>Quantum computing topics</h1>
        <p>
          Read short, accessible explanations and follow trusted sources for deeper
          study.
        </p>
      </section>

      <div className="learn-layout">
        <aside className="learn-sidebar">
          {topics.map((topic) => (
            <div
              key={topic.id}
              className={`learn-topic ${selectedId === topic.id ? "active" : ""}`}
              onClick={() => setSelectedId(topic.id)}
            >
              <strong>{topic.title}</strong>
              <div className="muted">{topic.summary}</div>
            </div>
          ))}
        </aside>

        <main className="learn-content">
          {!selectedTopic ? (
            <p className="loading">Loading topic...</p>
          ) : (
            <>
              <div className="badge">Topic</div>
              <h2>{selectedTopic.title}</h2>
              <p>{selectedTopic.summary}</p>

              <div className="divider" />

              <h3>Explanation</h3>
              {selectedTopic.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <h3>Why it matters</h3>
              <p>{selectedTopic.why_it_matters}</p>

              <h3>Trusted sources</h3>
              <ul className="source-list">
                {selectedTopic.sources.map((source, index) => (
                  <li key={index}>
                    <a href={source.url} target="_blank" rel="noreferrer">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </main>
      </div>
    </div>
  );
}