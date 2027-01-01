import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";
import { useAuth } from "@clerk/react";
import { useAuth as useAppAuth } from "../auth/AuthContext";
import { applicationList } from "../data/sampleApplications";
import { applicationReducer, type Action } from "./applicationReducer";
import { saveAction } from "./saveAction";
import type { Application } from "../types";

// Two contexts on purpose: `dispatch` stays the same, so components that only
// dispatch do not re-render when the list changes.
const ApplicationContext = createContext<Application[] | null>(null);
const DispatchContext = createContext<Dispatch<Action> | null>(null);

export function ApplicationsProvider({ children }: { children: ReactNode }) {
  // localDispatch changes only what is on screen
  const [applications, localDispatch] = useReducer(applicationReducer, []);
  const { isSignedIn, userId, getToken } = useAuth();
  const { isDemo } = useAppAuth();
  const [error, setError] = useState("");
  const queue = useRef(Promise.resolve());
  const [loadedFor, setLoadedFor] = useState<string | null>(null); // whose jobs have arrived
  const [loadFailed, setLoadFailed] = useState(false);

  // dispatch changes the screen AND saves to the server
  const dispatch = useCallback(
    (action: Action) => {
      localDispatch(action); // 1. screen updates at once
      if (isDemo) return; // demo changes stay in the browser
      queue.current = queue.current // 2. then save, one at a time
        .then(async () => {
          const res = await saveAction(action, await getToken());
          if (res && !res.ok) setError("Your last change was not saved.");
        })
        .catch(() => setError("Your last change was not saved."));
    },
    [getToken, isDemo],
  );

  // Load the jobs: sample data for the demo, the server for a signed-in user
  useEffect(() => {
    localDispatch({ type: "load", applications: [] }); // never show a previous user's jobs
    setLoadedFor(null);
    setLoadFailed(false);
    if (isDemo) {
      localDispatch({ type: "load", applications: applicationList });
      return;
    }
    if (!isSignedIn || !userId) return;

    let ignore = false;

    async function load(id: string) {
      try {
        const token = await getToken();
        const res = await fetch("/api/applications", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error(`Could not load jobs: ${res.status}`);
        const data = await res.json();
        if (ignore) return;
        localDispatch({ type: "load", applications: data });
        setLoadedFor(id);
      } catch (err) {
        console.error(err);
        if (!ignore) setLoadFailed(true);
      }
    }

    void load(userId);
    return () => {
      ignore = true; // an old request must not overwrite newer data
    };
  }, [isDemo, isSignedIn, userId, getToken]);

  // What to show: the error, the loading message, or the app itself
  let content: ReactNode = children;
  if (isSignedIn && loadFailed) {
    content = (
      <p className="page" role="alert">
        Could not load your applications.{" "}
        <button type="button" onClick={() => window.location.reload()}>
          Try again
        </button>
      </p>
    );
  } else if (isSignedIn && loadedFor !== userId) {
    content = (
      <p className="page" role="status">
        Loading your applications…
      </p>
    );
  }

  return (
    <ApplicationContext value={applications}>
      <DispatchContext value={dispatch}>
        {error && (
          <p className="page" role="alert">
            {error}{" "}
            <button type="button" onClick={() => window.location.reload()}>
              Reload
            </button>
          </p>
        )}
        {content}
      </DispatchContext>
    </ApplicationContext>
  );
}

export function useApplications() {
  const value = useContext(ApplicationContext);
  if (value === null) throw new Error("useApplications must be used inside ApplicationsProvider");
  return value;
}

export function useApplicationsDispatch() {
  const dispatch = useContext(DispatchContext);
  if (dispatch === null) {
    throw new Error("useApplicationsDispatch must be used inside ApplicationsProvider");
  }
  return dispatch;
}
