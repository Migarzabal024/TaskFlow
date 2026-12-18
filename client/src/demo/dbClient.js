// Reemplaza backend/src/db/client.js: la misma base Postgres, pero corriendo
// dentro del navegador con PGlite. Si el navegador lo permite, los datos se
// guardan en IndexedDB y siguen ahí al recargar; si no, quedan en memoria.
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "../../../backend/src/db/schema.js";

let current = null;
export let pg = null;
export let persistent = false;

async function loadFsBundle() {
  const res = await fetch(new URL("./pglite-fs.txt", import.meta.url));
  if (!res.ok) throw new Error("No se pudo cargar la base de la demo");
  const text = await res.text();
  const bin = atob(text.trim());
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes]);
}

export async function initDb() {
  if (current) return;
  const fsBundle = await loadFsBundle();
  try {
    pg = new PGlite("idb://familytask-demo", { fsBundle });
    await pg.waitReady;
    persistent = true;
  } catch {
    pg = new PGlite({ fsBundle });
    await pg.waitReady;
    persistent = false;
  }
  current = drizzle(pg, { schema });
}

// Los services importan `db` una sola vez al cargar; este proxy lo apunta a
// la instancia real cuando ya está lista.
export const db = new Proxy(
  {},
  {
    get(_, prop) {
      if (!current) throw new Error("La base de la demo todavía no está lista");
      const value = current[prop];
      return typeof value === "function" ? value.bind(current) : value;
    },
  }
);

export const pool = { end: async () => {} };
export default { db, pool };
