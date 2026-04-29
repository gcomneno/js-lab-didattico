// auth controlla se esiste un header di autorizzazione.
module.exports = async function auth(req, res, next) {
  // In JS un oggetto può non avere la chiave richiesta: qui controlliamo quel caso.
  if (!req.headers.authorization) {
    res.statusCode = 401;
    return res.send({ error: "Token mancante" });
  }

  await next();
};
