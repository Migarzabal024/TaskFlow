import { Link } from "react-router-dom";
import { LogoMark } from "../components/Logo";

export default function NotFoundPage() {
  return (
    <div className="auth-screen">
      <div className="auth-card stack card" style={{ textAlign: "center", alignItems: "center" }}>
        <LogoMark size={72} className="spinner-house" />
        <h1>¡Ups! 404</h1>
        <p className="text-muted">Buscamos por toda la casa y esta página no aparece.</p>
        <Link to="/" className="btn btn-primary">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
