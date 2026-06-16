import SoccerField from "./components/SoccerField";
import { useMatchStats } from "./hooks/useMatchStats";
import { useRobotStream } from "./hooks/useRobotStream";

function App() {
  const { ball, match, messageCount, robots, status } = useRobotStream();
  const { stats, status: statsStatus } = useMatchStats();

  return (
    <main className="app-shell">
      <section className="dashboard-header">
        <div>
          <p className="eyebrow">Robot Soccer</p>
          <h1>Real-Time Robot Monitoring Dashboard</h1>
        </div>
        <span className="status-pill">Phase 6</span>
      </section>

      <section className="placeholder-panel" aria-label="Dashboard workspace">
        <div className="stream-header">
          <div>
            <h2>2D field visualization</h2>
            <p>
              WebSocket drives the field in real time, while REST provides a
              slower match statistics summary.
            </p>
          </div>
          <div className={`connection-badge connection-badge--${status}`}>
            {status}
          </div>
        </div>

        <dl className="stream-stats">
          <div>
            <dt>Messages received</dt>
            <dd>{messageCount}</dd>
          </div>
          <div>
            <dt>Robots tracked</dt>
            <dd>{robots.length}</dd>
          </div>
          <div>
            <dt>Score</dt>
            <dd>
              {match ? `${match.score.blue} - ${match.score.red}` : "0 - 0"}
            </dd>
          </div>
          <div>
            <dt>Match time</dt>
            <dd>{match ? `${match.time}s` : "0s"}</dd>
          </div>
          <div>
            <dt>Phase</dt>
            <dd>{match?.phase ?? "connecting"}</dd>
          </div>
        </dl>

        <SoccerField ball={ball} robots={robots} />

        <section className="statistics-panel" aria-label="Match statistics">
          <div className="section-heading">
            <h3>Match statistics</h3>
            <span className={`stats-status stats-status--${statsStatus}`}>
              REST {statsStatus}
            </span>
          </div>

          <dl className="statistics-grid">
            <div>
              <dt>Robots tracked</dt>
              <dd>{stats?.robots_tracked ?? "-"}</dd>
            </div>
            <div>
              <dt>Average battery</dt>
              <dd>
                {stats ? `${stats.average_battery.toFixed(1)}%` : "-"}
              </dd>
            </div>
            <div>
              <dt>Ball speed</dt>
              <dd>{stats ? stats.ball_speed.toFixed(3) : "-"}</dd>
            </div>
            <div>
              <dt>Match time</dt>
              <dd>{stats ? `${stats.match_time}s` : "-"}</dd>
            </div>
            <div>
              <dt>Score</dt>
              <dd>
                {stats ? `${stats.score.blue} - ${stats.score.red}` : "-"}
              </dd>
            </div>
            <div>
              <dt>Phase</dt>
              <dd>{stats?.phase ?? "-"}</dd>
            </div>
          </dl>
        </section>

        <section className="debug-panel" aria-label="Latest robot JSON">
          <h3>Latest JSON debug</h3>
          <pre className="json-viewer">
            {JSON.stringify({ robots, ball, match }, null, 2)}
          </pre>
        </section>
      </section>
    </main>
  );
}

export default App;
