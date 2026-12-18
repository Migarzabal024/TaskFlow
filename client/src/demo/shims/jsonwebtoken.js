// En la demo no hay servidor ni secreto que proteger: el "token" es el
// payload en base64. La verificación de permisos sigue siendo la del
// backend real (middleware/auth.js carga el usuario desde la base).
function encode(obj) {
  return btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
}
function decode(str) {
  return JSON.parse(decodeURIComponent(escape(atob(str))));
}
export function sign(payload) {
  return `demo.${encode({ ...payload, iat: Date.now() })}`;
}
export function verify(token) {
  if (!token || !token.startsWith("demo.")) throw new Error("invalid token");
  return decode(token.slice(5));
}
export default { sign, verify };
