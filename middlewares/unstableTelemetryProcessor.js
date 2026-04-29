const sleep = require("../utils/sleep");

// Questo middleware simula un processore che può fallire a runtime.
module.exports = async function unstableTelemetryProcessor(req, res, next) {
  if (req.method === "POST" && req.path === "/telemetry") {
    await sleep(50);

    // Qui alziamo un errore per vedere in azione la catena errori.
    if (req.body.temperature > 100) {
      throw new Error("Temperatura fuori range");
    }
  }

  await next();
};
