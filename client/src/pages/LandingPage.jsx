import { Navigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Brand, HouseScene } from "../components/Logo";

// El flujo core de la spec (PLAN → ASSIGN → EXECUTE → COMMUNICATE → SUPERVISE)
// contado en criollo, para que se entienda de un vistazo.
const FLOW = [
  { icon: "🗓️", label: "Planear" },
  { icon: "👉", label: "Asignar" },
  { icon: "🧹", label: "Hacer" },
  { icon: "💬", label: "Charlar" },
  { icon: "👀", label: "Supervisar" },
];

export default function LandingPage() {
  const { isAuthenticated, family } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={family ? "/app/dashboard" : "/onboarding/create-family"} replace />;
  }

  return (
    <div className="auth-screen">
      <div className="auth-card stack">
        <div className="auth-card__brand">
          <HouseScene className="hero__art" />
          <h1 aria-label="FamilyTASK">
            <Brand size="lg" showMark={false} />
          </h1>
          <p className="text-muted" style={{ fontWeight: 600 }}>
            Las tareas de la casa, repartidas entre todos. Asigná, seguí cómo van y charlalas sin salir de la app.
          </p>
          <div className="flow-chips" aria-label="Cómo funciona">
            {FLOW.map((step) => (
              <span className="flow-chip" key={step.label}>
                <span aria-hidden="true">{step.icon}</span>
                {step.label}
              </span>
            ))}
          </div>
        </div>
        <div className="btn-group" style={{ flexDirection: "column" }}>
          <Link to="/login" className="btn btn-primary btn-block">
            Iniciar sesión
          </Link>
          <Link to="/register" className="btn btn-outline btn-block">
            Crear cuenta para mi familia
          </Link>
        </div>
      </div>
    </div>
  );
}
