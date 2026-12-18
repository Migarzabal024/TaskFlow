// Avatar de un integrante: círculo de color con sus iniciales.
// El color sale del nombre, así cada persona tiene siempre "su" color.

function initials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const first = parts[0][0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

function colorIndex(name = "") {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
  return hash % 6;
}

export default function Avatar({ name, size = "md" }) {
  const sizeClass = size === "md" ? "" : ` avatar--${size}`;
  return (
    <span className={`avatar avatar--c${colorIndex(name)}${sizeClass}`} aria-hidden="true">
      {initials(name)}
    </span>
  );
}
