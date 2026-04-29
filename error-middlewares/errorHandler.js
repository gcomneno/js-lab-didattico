// errorHandler è l'ultimo anello: trasforma l'errore in risposta HTTP-like.
module.exports = async function errorHandler(error, req, res, next) {
  res.statusCode = 500;
  res.send({
    error: "Errore interno del server",
    details: error.message
  });
};
