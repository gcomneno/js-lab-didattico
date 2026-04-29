// logger osserva la richiesta e poi la lascia proseguire.
module.exports = async function logger(req, res, next) {
  // Template literal: tipico JS per interpolare valori in una stringa.
  console.log(`[LOG] ${req.method} ${req.path}`);
  // await next() passa il controllo al middleware successivo.
  await next();
};
