const sleep = require("../utils/sleep");

// telemetryRoute chiude la richiesta e restituisce il payload arricchito.
module.exports = async function telemetryRoute(req, res, next) {
  if (req.method === "POST" && req.path === "/telemetry") {
    await sleep(100);

    return res.send({
      received: true,
      telemetry: req.body
    });
  }

  await next();
};
