const sleep = require("../utils/sleep");

// statusRoute gestisce la route GET /status e chiude la richiesta.
module.exports = async function statusRoute(req, res, next) {
  if (req.path === "/status" && req.method === "GET") {
    await sleep(50);

    // return è importante: fermiamo la chain qui.
    return res.send({
      ok: true,
      service: "iot-backend",
      uptime: "42h"
    });
  }

  await next();
};
