// "Servidor" de la demo: corre el backend real (rutas, middlewares,
// validaciones y services de backend/src) dentro del navegador y lo expone
// como un adapter de axios. El frontend no se entera de la diferencia.
import { runRouter } from "./shims/express.js";
import { initDb, pg } from "./dbClient.js";
import migrationSql from "../../../backend/src/db/migrations/0000_sudden_maestro.sql?raw";
import { seed } from "../../../backend/src/db/seed.js";
import authRoutes from "../../../backend/src/routes/authRoutes.js";
import familyRoutes from "../../../backend/src/routes/familyRoutes.js";
import invitationRoutes from "../../../backend/src/routes/invitationRoutes.js";
import taskRoutes from "../../../backend/src/routes/taskRoutes.js";
import notificationRoutes from "../../../backend/src/routes/notificationRoutes.js";
import statisticsRoutes from "../../../backend/src/routes/statisticsRoutes.js";
import { errorHandler, notFoundHandler } from "../../../backend/src/middleware/errorHandler.js";

const MOUNTS = [
  ["/api/auth", authRoutes],
  ["/api/families", familyRoutes],
  ["/api/invitations", invitationRoutes],
  ["/api/tasks", taskRoutes],
  ["/api/notifications", notificationRoutes],
  ["/api/statistics", statisticsRoutes],
];

let ready = null;

async function setup() {
  await initDb();
  const { rows } = await pg.query("select to_regclass('public.users') as t");
  if (!rows[0].t) {
    for (const statement of migrationSql.split("--> statement-breakpoint")) {
      if (statement.trim()) await pg.exec(statement);
    }
    await seed();
  }
}

export function ensureReady() {
  if (!ready) ready = setup();
  return ready;
}

export async function resetDemo() {
  await ensureReady();
  await pg.exec("drop schema public cascade; create schema public;");
  ready = null;
  localStorage.removeItem("familytask_token");
  await ensureReady();
}

function makeRes() {
  const res = {
    statusCode: 200,
    body: undefined,
    finished: false,
    onFinish: null,
    status(code) {
      res.statusCode = code;
      return res;
    },
    json(body) {
      res.body = body;
      res.finished = true;
      res.onFinish?.();
      return res;
    },
    send(body) {
      return res.json(body);
    },
  };
  return res;
}

function headerValue(headers, name) {
  if (!headers) return undefined;
  if (typeof headers.get === "function") return headers.get(name) ?? undefined;
  const key = Object.keys(headers).find((k) => k.toLowerCase() === name);
  return key ? headers[key] : undefined;
}

export async function demoAdapter(config) {
  await ensureReady();

  // axios le pasa al adapter la URL sin el baseURL: las unimos acá
  const base = (config.baseURL || "/api").replace(/\/+$/, "");
  const rawUrl = /^https?:/.test(config.url) ? config.url : `${base}/${String(config.url).replace(/^\/+/, "")}`;
  const url = new URL(rawUrl, "http://demo");
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const query = { ...Object.fromEntries(url.searchParams), ...(config.params || {}) };
  for (const key of Object.keys(query)) query[key] = String(query[key]);

  let body = config.data;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      // cuerpo no JSON: se pasa tal cual
    }
  }

  const req = {
    method: (config.method || "get").toUpperCase(),
    headers: { authorization: headerValue(config.headers, "authorization") },
    query,
    body: body ?? {},
    params: {},
  };
  const res = makeRes();

  try {
    const mount = MOUNTS.find(([prefix]) => path === prefix || path.startsWith(prefix + "/"));
    const handled = mount ? await runRouter(mount[1], req, res, path.slice(mount[0].length) || "/") : false;
    if (!handled && !res.finished) notFoundHandler(req, res);
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }

  // un poquito de demora para que se vean los estados de carga
  await new Promise((r) => setTimeout(r, 120));

  const response = { data: res.body, status: res.statusCode, statusText: "", headers: {}, config, request: {} };
  if (res.statusCode >= 400) {
    const error = new Error(`Request failed with status code ${res.statusCode}`);
    error.response = response;
    error.config = config;
    throw error;
  }
  return response;
}
