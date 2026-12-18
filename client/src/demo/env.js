// Reemplaza backend/src/config/env.js en la demo del navegador.
module.exports = {
  port: 0,
  databaseUrl: "pglite",
  jwtSecret: "demo",
  jwtExpiresIn: "7d",
  nodeEnv: "development",
  corsOrigin: ["*"],
};
