const sleep = require("../utils/sleep");

// telemetryEnricher arricchisce il body prima che arrivi alla route finale.
module.exports = async function telemetryEnricher(req, res, next) {
  if (req.method === "POST" && req.path === "/telemetry") {
    // Simuliamo un lavoro asincrono, ad esempio lettura config o chiamata esterna.
    await sleep(150);

    // Lo spread operator (...) è tipicissimo di JS moderno per copiare proprietà.
    req.body = {
      ...req.body,
      receivedAt: new Date().toISOString(),
      source: "sensor-gateway-01"
    };
  }

  await next();
};
