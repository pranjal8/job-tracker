import { useState, type SubmitEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext";

const DEMO_EMAIL = "demo@example.com";

export default function SignInPage() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Where the visitor was heading before being sent here (set by RequireAuth).
  const state: unknown = location.state;
  const requested =
    typeof state === "object" && state !== null && "from" in state && typeof state.from === "string"
      ? state.from
      : "/";
  const from = requested.startsWith("/") ? requested : "/"; // only ever redirect inside the app

  if (user) return <Navigate to={from} replace />;

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password === "") {
      setError("Enter your password.");
      return;
    }
    signIn(trimmed);
    navigate(from, { replace: true });
  }

  function signInAsDemo() {
    signIn(DEMO_EMAIL);
    navigate(from, { replace: true });
  }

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
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <h1>Sign in</h1>

          <label>
            Email
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="primary">
            Sign in
          </button>
          <button type="button" onClick={signInAsDemo}>
            Use the demo account
          </button>
        </form>
      </main>
    </div>
  );
}
