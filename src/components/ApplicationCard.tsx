import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { type Status, STATUSES } from "../constants";
import { useApplicationsDispatch } from "../state/ApplicationContext";
import type { Application } from "../types";
import { formatDate } from "../utils/formatDate";

interface Props {
  application: Application;
  onEdit: (id: Application["id"]) => void;
  onDelete: (application: Application) => void;
}

function ApplicationCard({ application, onEdit, onDelete }: Props) {
  const dispatch = useApplicationsDispatch();
  const { setNodeRef, setActivatorNodeRef, listeners, transform } = useDraggable({
    id: application.id,
  });

  const style = transform
    ? { transform: CSS.Translate.toString(transform), zIndex: 10 }
    : undefined;

  return (
    <div className="card" ref={setNodeRef} style={style}>
      <div className="card-select">
        <span ref={setActivatorNodeRef} className="drag-handle" aria-hidden="true" {...listeners}>
          ⠿
        </span>
        <select
          aria-label={`Status for ${application.company}`}
          value={application.status}
          onChange={(e) =>
            dispatch({ type: "move", id: application.id, status: e.target.value as Status })
          }
        >
          {STATUSES.map((item) => (
            <option value={item} key={item}>
              {item}
            </option>
          ))}
        </select>

        <button
          className="danger"
          aria-label={`Delete ${application.company}`}
          onClick={() => onDelete(application)}
        >
          Delete
        </button>
        <button aria-label={`Edit ${application.company}`} onClick={() => onEdit(application.id)}>
          Edit
        </button>
      </div>

      <p className="card-company">{application.company}</p>
      <p className="card-role">{application.role}</p>
      {application.notes && <p className="card-notes">{application.notes}</p>}
      {application.interviewDate && (
        <p className="card-date">Interview: {formatDate(application.interviewDate)}</p>
      )}
      {application.link && (
        <a href={application.link} target="_blank" rel="noreferrer">
          View posting
        </a>
      )}
    </div>
  );
}

export default ApplicationCard;
