import type { Action } from "./applicationReducer";

export async function saveAction(action: Action, token: string | null): Promise<Response | null> {
  const send = (method: string, path: string, body?: unknown) =>
    fetch(`/api/applications${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      // JSON drops undefined, so send null to clear a note or date
      body: JSON.stringify(body, (_key, value) => (value === undefined ? null : value)),
    });

  switch (action.type) {
    case "add":
    case "restore":
      return send("POST", "", action.application);
    case "move":
      return send("PATCH", `/${action.id}`, { status: action.status });
    case "update":
      return send("PATCH", `/${action.id}`, action.changes);
    case "delete":
      return send("DELETE", `/${action.id}`);
    case "load":
      return null; // came from the server, nothing to save
  }
}
