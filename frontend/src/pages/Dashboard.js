import { useEffect, useState } from "react";
import { fetchDashboard } from "../api";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const result = await fetchDashboard();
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
        <p className="loading">Loading dashboard...</p>
      </div>
    );
  }

  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const xpPercent = Math.max(
    0,
    Math.min(
      100,
      Math.round((data.xp_into_level / data.xp_needed_for_next_level) * 100)
    )
  );

  return (
    <div className="container">
      <section className="hero">
        <div className="badge">Progress</div>
        <h1>Your dashboard</h1>
        <p>Track your level, experience and daily learning streak.</p>
      </section>

      <div className="grid grid-3">
        <div className="stat-card">
          <div className="stat-label">Level</div>
          <div className="stat-value">{data.level}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total XP</div>
          <div className="stat-value">{data.xp}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Current streak</div>
          <div className="stat-value">{data.streak}</div>
        </div>
      </div>

      <div className="card">
        <h2>XP progress</h2>
        <div className="xp-bar">
          <div className="xp-fill" style={{ width: `${xpPercent}%` }} />
        </div>
        <p className="xp-meta">
          {data.xp_into_level} XP earned in this level out of{" "}
          {data.xp_needed_for_next_level}.
        </p>
      </div>

      <div className="card">
        <h2>Streak calendar</h2>
        <p className="muted">A simple view of your current seven-day streak rhythm.</p>
        <div className="streak">
          {days.map((day, index) => (
            <div
              key={day + index}
              className={`streak-day ${index < data.streak ? "active" : ""}`}
            >
              {day}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}