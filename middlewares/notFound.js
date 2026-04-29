// notFound è il fallback finale per le route non gestite.
module.exports = async function notFound(req, res, next) {
  res.statusCode = 404;
  res.send({ error: "Route non trovata" });
};
