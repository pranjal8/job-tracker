import { useState, type SubmitEvent } from "react";
import { useAuth as useClerkAuth } from "@clerk/react";
import { useAuth } from "../auth/AuthContext";

interface Analysis {
  matchedSkills: string[];
  missingSkills: string[];
  preparationTips: string[];
}

// One value for the whole request, so "loading" and "error" can't both be true
type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; result: Analysis };

export default function AnalyzerPage() {
  const { getToken } = useClerkAuth();
  const { isDemo } = useAuth();
  const [skills, setSkills] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: "loading" });

    try {
      const token = await getToken();
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ skills, jobDescription }),
      });
      const data = await res.json();
      if (!res.ok) return setState({ status: "error", message: data.error });
      setState({ status: "success", result: data });
    } catch {
      setState({ status: "error", message: "Could not analyze. Check your connection." });
    }
  }

  return (
    <>
      <h1>AI Analyzer</h1>
      <p className="page-subtitle">
        Paste a job description. See which of your skills match and what to prepare.
      </p>

      {isDemo ? (
        <p className="empty">Create a free account to use the analyzer.</p>
      ) : (
        <form className="analyzer-form" onSubmit={handleSubmit}>
          <label>
            Your skills
            <input
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="React, TypeScript, Redux"
              required
              minLength={2}
              maxLength={1000}
            />
          </label>
          <label>
            Job description
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={10}
              required
              minLength={50}
              maxLength={8000}
            />
          </label>
          <button type="submit" className="primary" disabled={state.status === "loading"}>
            {state.status === "loading" ? "Analyzing…" : "Analyze"}
          </button>
        </form>
      )}

      {state.status === "error" && <p role="alert">{state.message}</p>}

      {state.status === "success" && (
        <div aria-live="polite">
          <ResultList title="Matched skills" items={state.result.matchedSkills} />
          <ResultList title="Missing skills" items={state.result.missingSkills} />
          <ResultList title="How to prepare" items={state.result.preparationTips} />
          <p className="muted">AI can be wrong. Check this against the job description.</p>
        </div>
      )}
    </>
  );
}

function ResultList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="panel">
      <h2 className="panel-title">{title}</h2>
      {items.length === 0 ? (
        <p className="muted">None found.</p>
      ) : (
        <ul>
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
