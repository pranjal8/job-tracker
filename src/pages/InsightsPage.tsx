import { Link } from "react-router";
import { useApplications } from "../state/ApplicationContext";
import { getInsights, type Row } from "../utils/getInsights";

// Horizontal bars. The text carries the information; the bar is decoration (aria-hidden).
function Bars({ rows, showShare = false }: { rows: Row[]; showShare?: boolean }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  const first = rows[0]?.count ?? 0;

  return (
    <ul className="bars">
      {rows.map((r) => (
        <li key={r.label} className="bar-row">
          <span className="bar-label">{r.label}</span>
          <span className="bar-track" aria-hidden="true">
            <span
              className={`bar-fill ${r.tone ?? "seg-accent"}`}
              style={{ width: `${(r.count / max) * 100}%` }}
            />
          </span>
          <span className="bar-value">
            {r.count}
            {showShare && first > 0 && (
              <span className="muted"> · {Math.round((r.count / first) * 100)}%</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Vertical columns, one per week.
function WeeklyChart({ rows }: { rows: Row[] }) {
  const max = Math.max(1, ...rows.map((r) => r.count));

  return (
    <ol className="week-chart">
      {rows.map((r) => (
        <li key={r.label} className="week-col">
          <span className="week-count">{r.count}</span>
          <span className="week-plot" aria-hidden="true">
            <span className="week-bar" style={{ height: `${(r.count / max) * 100}%` }} />
          </span>
          <span className="week-label">{r.label}</span>
        </li>
      ))}
    </ol>
  );
}

export default function InsightsPage() {
  const applications = useApplications();
  const { byStatus, funnel, weekly } = getInsights(applications);

  return (
    <>
      <h1>Insights</h1>
      <p className="page-subtitle">What is working, and where applications stop moving.</p>

      {applications.length === 0 ? (
        <div className="empty">
          <p>Nothing to chart yet.</p>
          <Link to="/pipeline">Add your first application</Link>
        </div>
      ) : (
        <>
          <div className="two-col">
            <section className="panel" aria-labelledby="by-status-heading">
              <h2 id="by-status-heading" className="panel-title">
                By status
              </h2>
              <Bars rows={byStatus} />
            </section>

            <section className="panel" aria-labelledby="funnel-heading">
              <h2 id="funnel-heading" className="panel-title">
                Funnel
              </h2>
              <Bars rows={funnel} showShare />
              <p className="muted funnel-note">Percentages are relative to applications sent.</p>
            </section>
          </div>

          <section className="panel" aria-labelledby="weekly-heading">
            <h2 id="weekly-heading" className="panel-title">
              Added per week
            </h2>
            <WeeklyChart rows={weekly} />
          </section>
        </>
      )}
    </>
  );
}
