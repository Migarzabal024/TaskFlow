import { LogoMark } from "./Logo";

export default function Spinner({ label = "Cargando..." }) {
  return (
    <div className="spinner-wrap" role="status">
      <LogoMark size={56} className="spinner-house" />
      {label}
    </div>
  );
}
