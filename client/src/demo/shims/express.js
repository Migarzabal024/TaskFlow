// Reemplazo mínimo de `express` para correr las rutas reales del backend en
// el navegador (sólo lo que usan los archivos de backend/src/routes).

function compile(path) {
  const keys = [];
  const pattern = path
    .replace(/\/+$/, "")
    .replace(/:(\w+)/g, (_, key) => {
      keys.push(key);
      return "([^/]+)";
    });
  return { regex: new RegExp(`^${pattern || ""}/?$`), keys };
}

export function Router() {
  const stack = [];
  const router = { stack };
  router.use = (...handlers) => {
    stack.push({ method: null, handlers });
    return router;
  };
  for (const method of ["get", "post", "put", "patch", "delete"]) {
    router[method] = (path, ...handlers) => {
      stack.push({ method: method.toUpperCase(), ...compile(path), handlers });
      return router;
    };
  }
  return router;
}

// Recorre la pila del router como lo haría express: los `use` sin ruta
// corren siempre, los de método sólo si coincide método + ruta.
export function runRouter(router, req, res, path) {
  return new Promise((resolve, reject) => {
    const chain = [];
    for (const layer of router.stack) {
      if (layer.method === null) {
        chain.push(...layer.handlers);
        continue;
      }
      if (layer.method !== req.method) continue;
      const match = layer.regex.exec(path);
      if (!match) continue;
      const params = Object.fromEntries(layer.keys.map((k, i) => [k, decodeURIComponent(match[i + 1])]));
      chain.push((rq, rs, next) => {
        rq.params = params;
        next();
      });
      chain.push(...layer.handlers);
      chain.push(null); // fin de esta ruta: si llega acá, no matcheó nada más
      break;
    }

    let i = 0;
    function next(err) {
      if (err) return reject(err);
      if (res.finished) return resolve(true);
      const handler = chain[i++];
      if (handler === undefined || handler === null) return resolve(res.finished);
      try {
        const out = handler(req, res, next);
        if (out && typeof out.then === "function") out.catch(reject);
      } catch (e) {
        reject(e);
      }
    }
    res.onFinish = () => resolve(true);
    next();
  });
}

export default { Router };
