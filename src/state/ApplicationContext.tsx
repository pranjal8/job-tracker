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
  const [error, setError] = useState("");
  const queue = useRef(Promise.resolve());

  // dispatch changes the screen AND saves to the server
  const dispatch = useCallback(
    (action: Action) => {
      localDispatch(action); // 1. screen updates at once
      queue.current = queue.current // 2. then save, one at a time
        .then(async () => {
          const res = await saveAction(action, await getToken());
          if (res && !res.ok) setError("A change was not saved. Refresh the page.");
        })
        .catch(() => setError("A change was not saved. Refresh the page."));
    },
    [getToken],
  );

  // Load the signed-in user's jobs
  useEffect(() => {
    localDispatch({ type: "load", applications: [] }); // never show a previous user's jobs
    if (!isSignedIn) return;

    let ignore = false;

    async function load() {
      const token = await getToken();
      const res = await fetch("/api/applications", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return console.error("Could not load jobs", res.status);
      const data = await res.json();
      if (!ignore) localDispatch({ type: "load", applications: data });
    }

    void load();
    return () => {
      ignore = true; // an old request must not overwrite newer data
    };
  }, [isSignedIn, userId, getToken]);

  return (
    <ApplicationContext value={applications}>
      <DispatchContext value={dispatch}>
        {error && (
          <p className="page" role="alert">
            {error}
          </p>
        )}
        {children}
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
