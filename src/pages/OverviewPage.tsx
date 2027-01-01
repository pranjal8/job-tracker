import { Link } from "react-router";
import { STATUSES } from "../constants";
import { useApplications } from "../state/ApplicationContext";
import { getStats } from "../utils/getStats";
import { daysAgo, inDays } from "../utils/relativeTime";
import { useAuth } from "../auth/AuthContext";

function greeting(now = new Date()) {
  const hour = now.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function OverviewPage() {
  const applications = useApplications();
  const stats = getStats(applications);
  const present = STATUSES.filter((s) => stats.counts[s] > 0);
  const summary = present.map((s) => `${s} ${stats.counts[s]}`).join(", ");
  const { user } = useAuth();
  console.log(user);

  return (
    <>
      <h1>
        {greeting()}, {user?.name ?? "there"}.
      </h1>
      <p className="page-subtitle">
        You have {stats.total} application{stats.total === 1 ? "" : "s"} in play. Here is how they
        are spread across the pipeline.
      </p>

      {stats.total === 0 ? (
        <div className="empty">
          <p>Nothing to show yet.</p>
          <Link to="/pipeline">Add your first application</Link>
        </div>
      ) : (
        <>
          <section className="panel" aria-labelledby="pipeline-heading">
            <h2 id="pipeline-heading" className="panel-title">
              Pipeline
            </h2>
            <div className="stack-bar" role="img" aria-label={summary}>
              {present.map((s) => (
                <div
                  key={s}
                  className={`stack-seg seg-${s}`}
                  style={{ flexGrow: stats.counts[s] }}
                />
              ))}
            </div>
            <ul className="legend">
              {present.map((s) => (
                <li key={s}>
                  <span className={`dot seg-${s}`} />
                  {s} {stats.counts[s]}
                </li>
              ))}
            </ul>
          </section>

          <dl className="stat-row">
            <div className="stat">
              <dt>Applications</dt>
              <dd>{stats.total}</dd>
            </div>
            <div className="stat">
              <dt>Still active</dt>
              <dd>{stats.active}</dd>
            </div>
            <div className="stat">
              <dt>Offers</dt>
              <dd>{stats.offers}</dd>
            </div>
            <div className="stat">
              <dt>Response rate</dt>
              <dd>{stats.responseRate === null ? "–" : `${stats.responseRate}%`}</dd>
            </div>
          </dl>

          <div className="two-col">
            <section className="panel" aria-labelledby="interviews-heading">
              <h2 id="interviews-heading" className="panel-title">
                Interviews coming up
              </h2>
              {stats.upcomingInterviews.length === 0 ? (
                <p className="muted">No interviews scheduled.</p>
              ) : (
                <ul className="rows">
                  {stats.upcomingInterviews.slice(0, 5).map((a) => (
                    <li key={a.id}>
                      <span>
                        {a.company} · {a.role}
                      </span>
                      <span className="muted">{inDays(a.interviewDate)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="panel" aria-labelledby="followups-heading">
              <h2 id="followups-heading" className="panel-title">
                Time to follow up
              </h2>
              {stats.followUps.length === 0 ? (
                <p className="muted">Nothing waiting on a reply.</p>
              ) : (
                <ul className="rows">
                  {stats.followUps.slice(0, 5).map((a) => (
                    <li key={a.id}>
                      <span>{a.company}</span>
                      <span className="muted">applied {daysAgo(a.createdAt)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </>
      )}
    </>
  );
}
