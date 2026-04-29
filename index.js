// Versione sincrona minima della Chain of Responsibility.
class App {
  constructor() {
    this.middlewares = [];
  }

  use(middleware) {
    this.middlewares.push(middleware);
  }

  handle(req, res) {
    let index = 0;

    const next = () => {
      if (index >= this.middlewares.length) {
        if (!res.sent) {
          res.statusCode = 404;
          res.send({ error: "Nessun middleware ha gestito la richiesta" });
        }
        return;
      }

      const middleware = this.middlewares[index++];
      middleware(req, res, next);
    };

    next();
  }
}

function createResponse() {
  return {
    statusCode: 200,
    body: null,
    sent: false,
    send(payload) {
      if (this.sent) {
        throw new Error("Risposta già inviata");
      }

      this.body = payload;
      this.sent = true;
    }
  };
}

function logger(req, res, next) {
  console.log(`[LOG] ${req.method} ${req.path}`);
  next();
}

function auth(req, res, next) {
  if (!req.headers.authorization) {
    res.statusCode = 401;
    return res.send({ error: "Token mancante" });
  }

  next();
}

function statusRoute(req, res, next) {
  if (req.path === "/status" && req.method === "GET") {
    return res.send({
      ok: true,
      service: "iot-backend",
      uptime: "42h"
    });
  }

  next();
}

function devicesRoute(req, res, next) {
  if (req.path === "/devices" && req.method === "GET") {
    return res.send([
      { id: "dev-001", status: "online" },
      { id: "dev-002", status: "offline" }
    ]);
  }

  next();
}

function notFound(req, res, next) {
  res.statusCode = 404;
  res.send({ error: "Route non trovata" });
}

const app = new App();
app.use(logger);
app.use(auth);
app.use(statusRoute);
app.use(devicesRoute);
app.use(notFound);

function runTest(name, req) {
  const res = createResponse();
  app.handle(req, res);

  console.log(`\n=== ${name} ===`);
  console.log("statusCode:", res.statusCode);
  console.log("body:", JSON.stringify(res.body, null, 2));
}

runTest("Caso 1 - token mancante", {
  method: "GET",
  path: "/status",
  headers: {}
});

runTest("Caso 2 - /status con token", {
  method: "GET",
  path: "/status",
  headers: { authorization: "Bearer abc123" }
});

runTest("Caso 3 - /devices con token", {
  method: "GET",
  path: "/devices",
  headers: { authorization: "Bearer abc123" }
});

runTest("Caso 4 - route sconosciuta", {
  method: "GET",
  path: "/banana",
  headers: { authorization: "Bearer abc123" }
});
