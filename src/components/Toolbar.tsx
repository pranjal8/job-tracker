import { STATUS_FILTERS, type StatusFilter } from "../constants";
import type { SortOrder } from "../utils/getVisibleApplications";

interface Props {
  query: string;
  onQueryChange: (value: string) => void;
  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  sort: SortOrder;
  onSortChange: (value: SortOrder) => void;
}

export default function Toolbar({
  query,
  onQueryChange,
  status,
  onStatusChange,
  sort,
  onSortChange,
}: Props) {
  return (
    <div className="toolbar">
      <div className="chips" role="group" aria-label="Filter by status">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={f === status ? "chip active" : "chip"}
            aria-pressed={f === status}
            onClick={() => onStatusChange(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <input
        type="search"
        aria-label="Search applications"
        placeholder="Search company, role or notes"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />

      <select
        aria-label="Sort order"
        value={sort}
        onChange={(e) => onSortChange(e.target.value === "oldest" ? "oldest" : "newest")}
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>
    </div>
  );
}
