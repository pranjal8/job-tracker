import { SignIn } from "@clerk/react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../auth/AuthContext";

export default function SignInPage() {
  const { user, startDemo } = useAuth();
  const location = useLocation();

  // Where the visitor was heading before being sent here (set by RequireAuth)
  const state: unknown = location.state;
  const requested =
    typeof state === "object" && state !== null && "from" in state && typeof state.from === "string"
      ? state.from
      : "/";
  // Only redirect inside the app ("//other-site.com" would leave it)
  const from = requested.startsWith("/") && !requested.startsWith("//") ? requested : "/";

  if (user) return <Navigate to={from} replace />;

  return (
    <div className="auth">
      <aside className="auth-brand">
        <span className="logo">
          job<span>track</span>
        </span>
        <div>
          <h2>Every application, one clear picture.</h2>
          <p>Track where you applied, what moved forward, and what to prepare next.</p>
        </div>
      </aside>

      <main className="auth-panel">
        <SignIn routing="hash" withSignUp fallbackRedirectUrl={from} />
        <button type="button" onClick={startDemo}>
          Try the demo, no account needed
        </button>
      </main>
    </div>
  );
}
