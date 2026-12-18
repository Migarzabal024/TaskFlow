import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import * as taskService from "../services/taskService";
import TaskListItem from "../components/TaskListItem";
import EmptyState from "../components/EmptyState";
import ErrorAlert from "../components/ErrorAlert";
import Spinner from "../components/Spinner";
import { HouseScene } from "../components/Logo";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return { text: "¡Buen día", emoji: "☀️" };
  if (hour < 20) return { text: "¡Buenas tardes", emoji: "🌤️" };
  return { text: "¡Buenas noches", emoji: "🌙" };
}

function heroMessage(done, total) {
  if (total === 0) return "Hoy no hay tareas en la pizarra. ¡Día libre en casa!";
  if (done === total) return "¡Todo listo por hoy! La casa brilla ✨";
  if (done === 0) return `Hay ${total} ${total === 1 ? "tarea" : "tareas"} para hoy. ¡Arranquemos!`;
  return `Van ${done} de ${total}. ¡Vamos que se puede!`;
}

export default function DashboardPage() {
  const { isLeader, user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    taskService
      .listTasks()
      .then(setTasks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner label="Abriendo la casa..." />;

  const today = todayISO();
  const active = tasks.filter((t) => !["CANCELLED"].includes(t.status));
  const todayTasks = active.filter((t) => t.dueDate === today);
  const todayDone = todayTasks.filter((t) => t.status === "COMPLETED").length;
  const pending = active.filter((t) => t.status === "PENDING");
  const inProgress = active.filter((t) => t.status === "IN_PROGRESS");
  const completed = active.filter((t) => t.status === "COMPLETED");
  const needsAttention = active.filter((t) => t.status === "CANNOT_COMPLETE" || t.status === "EXPIRED");
  const hello = greeting();
  const percent = todayTasks.length ? Math.round((todayDone / todayTasks.length) * 100) : 0;

  return (
    <div className="stack">
      <section className="hero">
        <div className="hero__body">
          <div className="hero__eyebrow">Pizarra de hoy</div>
          <h1>
            {hello.text}, {user?.name?.split(" ")[0]}! <span aria-hidden="true">{hello.emoji}</span>
          </h1>
          <p style={{ fontWeight: 700 }}>{heroMessage(todayDone, todayTasks.length)}</p>
          {todayTasks.length > 0 && (
            <div
              className="progress-bar"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
              aria-label="Avance de las tareas de hoy"
            >
              <div className="progress-bar__fill" style={{ width: `${percent}%` }} />
            </div>
          )}
          {isLeader && (
            <div style={{ marginTop: 14 }}>
              <Link to="/app/tasks/new" className="btn btn-primary">
                ➕ Nueva tarea
              </Link>
            </div>
          )}
        </div>
        <HouseScene className="hero__art" />
      </section>

      <ErrorAlert message={error} />

      {isLeader ? (
        <section className="grid-stats" aria-label="Resumen">
          <div className="stat-tile">
            <div className="stat-tile__value">{pending.length}</div>
            <div className="stat-tile__label">📝 Pendientes</div>
          </div>
          <div className="stat-tile">
            <div className="stat-tile__value">{inProgress.length}</div>
            <div className="stat-tile__label">💪 En curso</div>
          </div>
          <div className="stat-tile">
            <div className="stat-tile__value">{completed.length}</div>
            <div className="stat-tile__label">🎉 Completadas</div>
          </div>
        </section>
      ) : null}

      <div className="two-col">
        <section>
          <h2 className="section-title">
            <span aria-hidden="true">📌</span>
            {isLeader ? "Tareas de hoy" : "Tus tareas de hoy"}
            <span className="count-pill">{todayTasks.length}</span>
          </h2>
          {todayTasks.length === 0 ? (
            <div className="card">
              <EmptyState emoji="🛋️">No hay tareas con vencimiento hoy.</EmptyState>
            </div>
          ) : (
            <div className="stack">
              {todayTasks.map((t) => (
                <TaskListItem key={t.id} task={t} />
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="section-title">
            <span aria-hidden="true">🙋</span>
            {isLeader ? "Necesitan tu atención" : "Tareas que requieren acción"}
            <span className="count-pill">{needsAttention.length}</span>
          </h2>
          {needsAttention.length === 0 ? (
            <div className="card">
              <EmptyState emoji="🌈">Todo en orden por ahora.</EmptyState>
            </div>
          ) : (
            <div className="stack">
              {needsAttention.map((t) => (
                <TaskListItem key={t.id} task={t} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
