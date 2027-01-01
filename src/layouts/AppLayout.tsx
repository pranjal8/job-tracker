import { NavLink, Outlet } from "react-router";
import { useAuth } from "../auth/AuthContext";

const links = [
  { to: "/", label: "Overview", end: true },
  { to: "/insights", label: "Insights" },
  { to: "/pipeline", label: "Pipeline" },
  { to: "/analyzer", label: "AI Analyzer" },
];

export default function AppLayout() {
  const { user, isDemo, signOut } = useAuth();

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <span className="logo">
            job<span>track</span>
          </span>

          <nav className="nav" aria-label="Main">
            {links.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="topbar-user">
            <span className="avatar" title={user?.email}>
              {user?.name.charAt(0).toUpperCase()}
            </span>
            <button type="button" onClick={signOut}>
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="page">
        {isDemo && (
          <p className="demo-banner" role="status">
            Demo mode: changes are not saved. Log out to create an account.
          </p>
        )}
        <Outlet />
      </main>
    </>
  );
}
