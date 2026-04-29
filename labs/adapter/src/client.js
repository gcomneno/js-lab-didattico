// notify è il client: vuole solo un oggetto con metodo send(message).
function notify(service, message) {
  if (!service || typeof service.send !== "function") {
    throw new Error("Servizio di notifica non compatibile");
  }

  return service.send(message);
}

module.exports = notify;
