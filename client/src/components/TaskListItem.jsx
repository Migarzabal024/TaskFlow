import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";
import Avatar from "./Avatar";
import { formatDueDateTime } from "../utils/format";

export default function TaskListItem({ task }) {
  const isComposite = Array.isArray(task.subtasks) || task.assignedToId == null;
  return (
    <Link
      to={`/app/tasks/${task.id}`}
      className={`card task-card task-card--${task.priority} task-card--${task.status}`}
    >
      <div className="task-row">
        <div style={{ minWidth: 0 }}>
          <span className="task-card__title">{task.title}</span>
          {task.assigneeName && (
            <span className="assignee">
              <Avatar name={task.assigneeName} size="sm" />
              {task.assigneeName}
            </span>
          )}
          {isComposite && !task.assigneeName && <span className="assignee">🧩 Tarea en equipo</span>}
        </div>
        <StatusBadge status={task.status} />
      </div>
      <div className="task-row__meta">
        <PriorityBadge priority={task.priority} />
        <span className="badge">
          <span aria-hidden="true">📅</span> {formatDueDateTime(task)}
        </span>
      </div>
    </Link>
  );
}
