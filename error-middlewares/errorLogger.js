// errorLogger osserva l'errore e lo passa avanti al prossimo error handler.
module.exports = async function errorLogger(error, req, res, next) {
  console.error(`[ERROR] ${req.method} ${req.path} -> ${error.message}`);
  await next(error);
};
