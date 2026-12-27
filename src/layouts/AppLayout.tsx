import React from "react";
import { NavLink, Outlet } from "react-router";

const links = [
  { to: "/", label: "Overview", end: true },
  { to: "/insights", label: "Insights" },
  { to: "/pipeline", label: "Pipeline" },
  { to: "/analyzer", label: "AI Analyzer" },
];
const AppLayout = () => {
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
        </div>
      </header>

      <main className="page">
        <Outlet />
      </main>
    </>
  );
};

export default AppLayout;
