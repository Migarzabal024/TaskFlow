import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Avatar from "../components/Avatar";
import { askConfirm } from "../components/ConfirmDialog";

// Sólo en la demo: entrar con un toque como alguien de la familia Perez.
const PEOPLE = [
  { name: "Ana Lider", email: "ana.leader@familytask.dev", role: "👑 Líder: crea y asigna tareas" },
  { name: "Juan Perez", email: "juan.member@familytask.dev", role: "🙂 Integrante" },
  { name: "Sofia Perez", email: "sofia.member@familytask.dev", role: "🙂 Integrante" },
];

export default function DemoLogins() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [dbReady, setDbReady] = useState(false);

  // Prepara la base apenas se abre la pantalla (la primera vez tarda unos segundos).
  useEffect(() => {
    import("./server.js")
      .then((m) => m.ensureReady())
      .then(() => setDbReady(true))
      .catch((e) => setError(e.message));
  }, []);

  async function enter(email) {
    setBusy(email);
    setError("");
    try {
      await login({ email, password: "Password123!" });
      navigate("/", { replace: true });
    } catch (e) {
      setError(e.message);
      setBusy("");
    }
  }

  async function reset() {
    if (!(await askConfirm("¿Volver la demo a los datos de ejemplo? Se borra lo que hayas hecho.", { confirmLabel: "Sí, reiniciar" }))) return;
    setBusy("reset");
    const { resetDemo } = await import("./server.js");
    await resetDemo();
    window.location.reload();
  }

  return (
    <div className="card stack" style={{ marginBottom: 16 }}>
      <div>
        <h2 className="section-title" style={{ margin: 0 }}>🎮 Modo demo</h2>
        <p className="text-sm text-muted" style={{ margin: 0 }}>
          Entrá como alguien de la familia Perez. Todo corre en tu navegador.
        </p>
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      {!dbReady && !error && (
        <div className="alert alert-info" role="status">
          Preparando la casa... la primera vez tarda unos segundos.
        </div>
      )}
      {PEOPLE.map((p) => (
        <button
          key={p.email}
          type="button"
          className="btn btn-outline btn-block"
          style={{ justifyContent: "flex-start", gap: 12 }}
          disabled={!!busy}
          onClick={() => enter(p.email)}
        >
          <Avatar name={p.name} size="sm" />
          <span style={{ textAlign: "left", lineHeight: 1.15 }}>
            {busy === p.email ? (dbReady ? "Entrando..." : "Preparando la casa...") : p.name}
            <br />
            <span className="text-sm text-muted" style={{ fontFamily: "var(--font-body)", fontWeight: 700 }}>
              {p.role}
            </span>
          </span>
        </button>
      ))}
      <button type="button" className="link-btn text-sm" onClick={reset} disabled={!!busy}>
        ↺ Reiniciar datos de ejemplo
      </button>
    </div>
  );
}
