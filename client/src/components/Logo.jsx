// Identidad visual de FamilyTASK: una casita con un tilde en la ventana.

export function LogoMark({ size = 36, className = "" }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* chimenea */}
      <rect x="42" y="10" width="9" height="16" rx="2.5" fill="#FFC845" stroke="#2D2250" strokeWidth="3.5" />
      {/* cuerpo */}
      <rect x="11" y="28" width="42" height="29" rx="7" fill="#FFF7EC" stroke="#2D2250" strokeWidth="3.5" />
      {/* techo */}
      <path
        d="M6.5 31.5 29.3 10.6a4 4 0 0 1 5.4 0L57.5 31.5"
        stroke="#2D2250"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FF6B57"
      />
      {/* ventana con tilde */}
      <rect x="18" y="35" width="15" height="13" rx="4" fill="#7FE3C6" stroke="#2D2250" strokeWidth="3" />
      <path d="m21.5 41.5 2.6 2.6 5-5.2" stroke="#2D2250" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* puerta */}
      <path d="M38 57V43.5a3.5 3.5 0 0 1 3.5-3.5h0a3.5 3.5 0 0 1 3.5 3.5V57" fill="#8FD3FF" stroke="#2D2250" strokeWidth="3" />
    </svg>
  );
}

export function Brand({ size = "md", showMark = true }) {
  const lg = size === "lg";
  return (
    <span className={`brand${lg ? " brand--lg" : ""}`}>
      {showMark && <LogoMark size={lg ? 64 : 34} />}
      <span className="brand__word">
        Family<b>TASK</b>
      </span>
    </span>
  );
}

// Ilustración más grande para el inicio: la casa con la familia asomada.
export function HouseScene({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 160 140" fill="none" aria-hidden="true" focusable="false">
      {/* sol */}
      <circle cx="132" cy="26" r="14" fill="#FFC845" stroke="#2D2250" strokeWidth="3" />
      {/* nube */}
      <path
        d="M18 34a9 9 0 0 1 17-4 7 7 0 1 1 3 13H20a7 7 0 0 1-2-9Z"
        fill="#fff"
        stroke="#2D2250"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* pasto */}
      <path d="M8 128c20-8 124-8 144 0" stroke="#2D2250" strokeWidth="3" strokeLinecap="round" fill="#7FE3C6" />
      {/* chimenea */}
      <rect x="100" y="34" width="13" height="26" rx="3" fill="#FFC845" stroke="#2D2250" strokeWidth="3" />
      {/* casa */}
      <rect x="34" y="62" width="92" height="64" rx="10" fill="#FFF7EC" stroke="#2D2250" strokeWidth="3" />
      <path
        d="M24 68 76.5 24a5.5 5.5 0 0 1 7 0L136 68"
        fill="#FF6B57"
        stroke="#2D2250"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* ventana izquierda con dos caritas */}
      <rect x="44" y="74" width="40" height="28" rx="6" fill="#8FD3FF" stroke="#2D2250" strokeWidth="3" />
      <circle cx="56" cy="92" r="7" fill="#FFB3CF" stroke="#2D2250" strokeWidth="2.5" />
      <circle cx="72" cy="94" r="5.5" fill="#FFC845" stroke="#2D2250" strokeWidth="2.5" />
      <circle cx="54" cy="91" r="1.2" fill="#2D2250" />
      <circle cx="58" cy="91" r="1.2" fill="#2D2250" />
      <path d="M54 94.5c1.2 1 2.8 1 4 0" stroke="#2D2250" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="70.5" cy="93.5" r="1" fill="#2D2250" />
      <circle cx="73.5" cy="93.5" r="1" fill="#2D2250" />
      {/* puerta con corazón */}
      <path d="M96 126V96a8 8 0 0 1 16 0v30" fill="#C9B6FF" stroke="#2D2250" strokeWidth="3" />
      <path
        d="M104 108.5s-4.5-2.7-4.5-5.6a2.5 2.5 0 0 1 4.5-1.5 2.5 2.5 0 0 1 4.5 1.5c0 2.9-4.5 5.6-4.5 5.6Z"
        fill="#FF6B57"
        stroke="#2D2250"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* lista pegada en la puerta */}
      <rect x="45" y="108" width="34" height="12" rx="3" fill="#fff" stroke="#2D2250" strokeWidth="2.5" />
      <path d="m49 114 2 2 3.5-3.5M58 114h17" stroke="#2D2250" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
