import { useEffect, useRef, useState } from "react";

// Confirmación con el estilo de la app, en lugar de window.confirm (que
// además está bloqueado cuando la app corre dentro de un iframe sandbox).
// Uso: if (!(await askConfirm("¿Seguro?"))) return;

let open = null;

export function askConfirm(message, { confirmLabel = "Sí, dale", danger = true } = {}) {
  if (!open) return Promise.resolve(window.confirm(message));
  return new Promise((resolve) => open({ message, confirmLabel, danger, resolve }));
}

export default function ConfirmHost() {
  const [state, setState] = useState(null);
  const confirmRef = useRef(null);

  useEffect(() => {
    open = setState;
    return () => {
      open = null;
    };
  }, []);

  useEffect(() => {
    if (!state) return undefined;
    confirmRef.current?.focus();
    function onKey(e) {
      if (e.key === "Escape") close(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function close(answer) {
    state?.resolve(answer);
    setState(null);
  }

  if (!state) return null;

  return (
    <div className="dialog-backdrop" onClick={() => close(false)}>
      <div
        className="card dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-msg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dialog__emoji" aria-hidden="true">
          🤔
        </div>
        <p id="confirm-msg" className="dialog__msg">
          {state.message}
        </p>
        <div className="btn-group" style={{ justifyContent: "center" }}>
          <button type="button" className="btn btn-outline" onClick={() => close(false)}>
            Mejor no
          </button>
          <button
            ref={confirmRef}
            type="button"
            className={`btn ${state.danger ? "btn-danger" : "btn-primary"}`}
            onClick={() => close(true)}
          >
            {state.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
