import { useEffect, useState, type ReactNode } from "react";
import { STATUSES, type Status, type StatusFilter } from "../constants";
import { useApplications, useApplicationsDispatch } from "../state/ApplicationContext";
import AddApplicationForm from "../components/AddApplicationForm";
import ApplicationList from "../components/ApplicationList";
import Board from "../components/Board";
import EditApplicationDialog from "../components/EditApplicationDialog";
import Toolbar from "../components/Toolbar";
import { getVisibleApplications, type SortOrder } from "../utils/getVisibleApplications";
import type { Application } from "../types";

type View = "board" | "list";
const VIEWS: View[] = ["board", "list"];

export default function PipelinePage() {
  const applications = useApplications();
  const dispatch = useApplicationsDispatch();

  // View settings: they change what is shown, not the data, so they are plain state here.
  const [view, setView] = useState<View>("board");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sort, setSort] = useState<SortOrder>("newest");

  // Shared by both views: which card is being edited, and what can still be undone.
  const [editingId, setEditingId] = useState<Application["id"] | null>(null);
  const [undo, setUndo] = useState<{ application: Application; index: number } | null>(null);

  // Derived on every render. Never stored in state.
  const visible = getVisibleApplications(applications, { query, status: statusFilter, sort });
  const shownStatuses: readonly Status[] =
    statusFilter === "all" ? STATUSES : STATUSES.filter((s) => s === statusFilter);
  const editing = applications.find((a) => a.id === editingId) ?? null;

  function handleDelete(application: Application) {
    // Position in the FULL list, so Undo can put the card back where it was.
    const index = applications.findIndex((a) => a.id === application.id);
    dispatch({ type: "delete", id: application.id });
    setUndo({ application, index });
  }

  function handleUndo() {
    if (!undo) return;
    dispatch({ type: "restore", application: undo.application, index: undo.index });
    setUndo(null);
  }

  function clearFilters() {
    setQuery("");
    setStatusFilter("all");
    setSort("newest");
  }

  // Hide the toast after 5 seconds. The cleanup cancels the old timer whenever a new
  // delete replaces `undo`, so an earlier timer can never close a newer toast.
  useEffect(() => {
    if (!undo) return;
    const timer = setTimeout(() => setUndo(null), 5000);
    return () => clearTimeout(timer);
  }, [undo]);

  // Checked in order: no data at all, then nothing matching the filters, then the chosen view.
  let content: ReactNode;
  if (applications.length === 0) {
    content = (
      <div className="empty">
        <p>No applications yet. Add your first one above.</p>
      </div>
    );
  } else if (visible.length === 0) {
    content = (
      <div className="empty">
        <p>No applications match your search.</p>
        <button type="button" onClick={clearFilters}>
          Clear filters
        </button>
      </div>
    );
  } else if (view === "board") {
    content = (
      <Board
        applications={visible}
        statuses={shownStatuses}
        onEdit={setEditingId}
        onDelete={handleDelete}
      />
    );
  } else {
    content = (
      <ApplicationList applications={visible} onEdit={setEditingId} onDelete={handleDelete} />
    );
  }

  return (
    <>
      <h1>Pipeline</h1>
      <p className="page-subtitle">
        {view === "board"
          ? "Drag a card to another column to update its stage. The overview and insights update with it."
          : "Every application in one list. Filter by stage, search, or update a status inline."}
      </p>

      <div className="segmented" role="group" aria-label="View">
        {VIEWS.map((v) => (
          <button
            key={v}
            type="button"
            className={v === view ? "segment active" : "segment"}
            aria-pressed={v === view}
            onClick={() => setView(v)}
          >
            {v}
          </button>
        ))}
      </div>

      <AddApplicationForm />
      <Toolbar
        query={query}
        onQueryChange={setQuery}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        sort={sort}
        onSortChange={setSort}
      />

      {content}

      <EditApplicationDialog application={editing} onClose={() => setEditingId(null)} />

      {/* Outside `content`, so it stays visible even if the board just became empty */}
      {undo && (
        <div className="toast" role="status">
          <span>{undo.application.company} deleted</span>
          <button type="button" onClick={handleUndo}>
            Undo
          </button>
        </div>
      )}
    </>
  );
}
