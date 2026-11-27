import { STATUSES, isStatus } from "../constants";
import { useApplicationsDispatch } from "../state/ApplicationContext";
import { daysAgo } from "../utils/relativeTime";
import type { Application } from "../types";

interface Props {
  applications: Application[];
  onEdit: (id: Application["id"]) => void;
  onDelete: (application: Application) => void;
}

export default function ApplicationList({ applications, onEdit, onDelete }: Props) {
  const dispatch = useApplicationsDispatch();

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Company</th>
            <th scope="col">Added</th>
            <th scope="col">Status</th>
            <th scope="col">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {applications.map((a) => (
            <tr key={a.id}>
              <td>
                <strong>{a.company}</strong>
                <div className="muted">{a.role}</div>
              </td>
              <td>{daysAgo(a.createdAt)}</td>
              <td>
                <select
                  className={`pill stage-${a.status}`}
                  aria-label={`Status for ${a.company}`}
                  value={a.status}
                  onChange={(e) => {
                    const next = e.target.value;
                    if (isStatus(next)) dispatch({ type: "move", id: a.id, status: next });
                  }}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </td>
              <td>
                <div className="actions">
                  <button
                    type="button"
                    aria-label={`Edit ${a.company}`}
                    onClick={() => onEdit(a.id)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="danger"
                    aria-label={`Delete ${a.company}`}
                    onClick={() => onDelete(a)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
