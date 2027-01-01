import { DndContext, PointerSensor, pointerWithin, useSensors, useSensor } from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import { isStatus, type Status } from "../constants";
import { useApplicationsDispatch } from "../state/ApplicationContext";
import type { Application } from "../types";
import Column from "./Column";

interface Props {
  applications: Application[];
  statuses: readonly Status[];
  onEdit: (id: Application["id"]) => void;
  onDelete: (application: Application) => void;
}

export default function Board({ applications, statuses, onEdit, onDelete }: Props) {
  const dispatch = useApplicationsDispatch();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || !isStatus(over.id)) return;

    // Only visible cards can be dragged, so looking in this list is enough.
    const app = applications.find((a) => a.id === active.id);
    if (!app || app.status === over.id) return;

    dispatch({ type: "move", id: app.id, status: over.id });
  }

  return (
    <DndContext sensors={sensors} collisionDetection={pointerWithin} onDragEnd={handleDragEnd}>
      <div className="board">
        {statuses.map((status) => (
          <Column
            key={status}
            status={status}
            applications={applications.filter((a) => a.status === status)}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </DndContext>
  );
}
