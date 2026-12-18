// Sólo lo que usa backend/src/utils/token.js (y bcryptjs) en el navegador.
export function randomBytes(n) {
  const bytes = new Uint8Array(n);
  globalThis.crypto.getRandomValues(bytes);
  bytes.toString = (enc) =>
    enc === "hex" ? Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("") : String.fromCharCode(...bytes);
  return bytes;
}
export default { randomBytes };
