// jsonBodyValidator controlla il payload solo per una route specifica.
module.exports = async function jsonBodyValidator(req, res, next) {
  // Notare il pattern classico JS: controllo metodo + path.
  if (req.method === "POST" && req.path === "/telemetry") {
    // typeof è molto usato in JS per validare i primitivi.
    if (!req.body || typeof req.body.temperature !== "number") {
      res.statusCode = 400;
      return res.send({ error: "Payload non valido" });
    }
  }

  await next();
};
