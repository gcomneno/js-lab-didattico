// La classe App rappresenta un micro-framework minimale basato su middleware.
class App {
  // Il costruttore prepara lo stato interno dell'applicazione.
  constructor() {
    // Qui teniamo i middleware normali: logger, auth, route, ecc.
    this.middlewares = [];
    // Qui teniamo i middleware speciali che gestiscono gli errori.
    this.errorMiddlewares = [];
  }

  // use registra un middleware normale nella pipeline principale.
  use(middleware) {
    // push è un metodo tipico degli array JS: aggiunge un elemento in coda.
    this.middlewares.push(middleware);
  }

  // useError registra un middleware di errore nella pipeline secondaria.
  useError(errorMiddleware) {
    // Anche qui usiamo push per conservare l'ordine di esecuzione.
    this.errorMiddlewares.push(errorMiddleware);
  }

  // handle esegue la richiesta attraversando la catena dei middleware.
  async handle(req, res) {
    // index tiene traccia di quale middleware normale stiamo per eseguire.
    let index = 0;
    // errorIndex tiene traccia di quale error middleware stiamo per eseguire.
    let errorIndex = 0;

    // nextError inoltra l'errore al prossimo handler della catena errori.
    const nextError = async (error) => {
      // Se abbiamo finito gli error middleware, chiudiamo con un 500 di fallback.
      if (errorIndex >= this.errorMiddlewares.length) {
        // Controlliamo se qualcuno ha già inviato una risposta.
        if (!res.sent) {
          // Impostiamo un classico codice di errore server.
          res.statusCode = 500;
          // send scrive il payload finale nella nostra response minimale.
          res.send({
            error: "Errore interno del server",
            details: error.message
          });
        }
        return;
      }

      // Recuperiamo il prossimo error middleware e incrementiamo l'indice.
      const errorMiddleware = this.errorMiddlewares[errorIndex++];
      // Lo eseguiamo passando errore, request, response e nextError.
      await errorMiddleware(error, req, res, nextError);
    };

    // next inoltra la richiesta al prossimo middleware normale.
    const next = async () => {
      // Se non ci sono più middleware normali, chiudiamo con un 404 di fallback.
      if (index >= this.middlewares.length) {
        // Anche qui evitiamo di rispondere due volte.
        if (!res.sent) {
          // 404 significa: nessuno ha gestito la richiesta.
          res.statusCode = 404;
          res.send({ error: "Nessun middleware ha gestito la richiesta" });
        }
        return;
      }

      // Recuperiamo il middleware corrente e avanzamo al prossimo.
      const middleware = this.middlewares[index++];

      // try/catch centralizza la gestione errori invece di duplicarla ovunque.
      try {
        // Il middleware riceve req, res e next come nello stile Express.
        await middleware(req, res, next);
      } catch (error) {
        // Se qualcosa va storto, deviamo l'esecuzione verso la catena errori.
        await nextError(error);
      }
    };

    // Avviamo la pipeline dal primo middleware.
    await next();
  }
}

// CommonJS esporta la classe per l'uso in altri file tramite require(...).
module.exports = App;
