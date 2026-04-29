// Questa versione monolitica tiene tutto in un unico file per studio passo-passo.
class App {
  constructor() {
    this.middlewares = [];
    this.errorMiddlewares = [];
  }

  use(middleware) {
    this.middlewares.push(middleware);
  }

  useError(errorMiddleware) {
    this.errorMiddlewares.push(errorMiddleware);
  }

  async handle(req, res) {
    let index = 0;
    let errorIndex = 0;

    const nextError = async (error) => {
      if (errorIndex >= this.errorMiddlewares.length) {
        if (!res.sent) {
          res.statusCode = 500;
          res.send({
            error: "Errore interno del server",
            details: error.message
          });
        }
        return;
      }

      const errorMiddleware = this.errorMiddlewares[errorIndex++];
      await errorMiddleware(error, req, res, nextError);
    };

    const next = async () => {
      if (index >= this.middlewares.length) {
        if (!res.sent) {
          res.statusCode = 404;
          res.send({ error: "Nessun middleware ha gestito la richiesta" });
        }
        return;
      }

      const middleware = this.middlewares[index++];

      try {
        await middleware(req, res, next);
      } catch (error) {
        await nextError(error);
      }
    };

    await next();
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

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function logger(req, res, next) {
  console.log(`[LOG] ${req.method} ${req.path}`);
  await next();
}

async function auth(req, res, next) {
  if (!req.headers.authorization) {
    res.statusCode = 401;
    return res.send({ error: "Token mancante" });
  }

  await next();
}

async function jsonBodyValidator(req, res, next) {
  if (req.method === "POST" && req.path === "/telemetry") {
    if (!req.body || typeof req.body.temperature !== "number") {
      res.statusCode = 400;
      return res.send({ error: "Payload non valido" });
    }
  }

  await next();
}

async function telemetryEnricher(req, res, next) {
  if (req.method === "POST" && req.path === "/telemetry") {
    await sleep(150);

    req.body = {
      ...req.body,
      receivedAt: new Date().toISOString(),
      source: "sensor-gateway-01"
    };
  }

  await next();
}

async function unstableTelemetryProcessor(req, res, next) {
  if (req.method === "POST" && req.path === "/telemetry") {
    await sleep(50);

    if (req.body.temperature > 100) {
      throw new Error("Temperatura fuori range");
    }
  }

  await next();
}

async function statusRoute(req, res, next) {
  if (req.path === "/status" && req.method === "GET") {
    await sleep(50);

    return res.send({ ok: true, service: "iot-backend", uptime: "42h" });
  }

  await next();
}

async function devicesRoute(req, res, next) {
  if (req.path === "/devices" && req.method === "GET") {
    await sleep(50);

    return res.send([
      { id: "dev-001", status: "online" },
      { id: "dev-002", status: "offline" }
    ]);
  }

  await next();
}

async function telemetryRoute(req, res, next) {
  if (req.method === "POST" && req.path === "/telemetry") {
    await sleep(100);

    return res.send({ received: true, telemetry: req.body });
  }

  await next();
}

async function notFound(req, res, next) {
  res.statusCode = 404;
  res.send({ error: "Route non trovata" });
}

async function errorLogger(error, req, res, next) {
  console.error(`[ERROR] ${req.method} ${req.path} -> ${error.message}`);
  await next(error);
}

async function errorHandler(error, req, res, next) {
  res.statusCode = 500;
  res.send({ error: "Errore interno del server", details: error.message });
}

const app = new App();
app.use(logger);
app.use(auth);
app.use(jsonBodyValidator);
app.use(telemetryEnricher);
app.use(unstableTelemetryProcessor);
app.use(statusRoute);
app.use(devicesRoute);
app.use(telemetryRoute);
app.use(notFound);
app.useError(errorLogger);
app.useError(errorHandler);

async function runTest(name, req) {
  const res = createResponse();
  await app.handle(req, res);

  console.log(`\n=== ${name} ===`);
  console.log("statusCode:", res.statusCode);
  console.log("body:", JSON.stringify(res.body, null, 2));
}

async function main() {
  await runTest("Caso 1 - token mancante", { method: "GET", path: "/status", headers: {} });
  await runTest("Caso 2 - /status con token", { method: "GET", path: "/status", headers: { authorization: "Bearer abc123" } });
  await runTest("Caso 3 - /devices con token", { method: "GET", path: "/devices", headers: { authorization: "Bearer abc123" } });
  await runTest("Caso 4 - route sconosciuta", { method: "GET", path: "/banana", headers: { authorization: "Bearer abc123" } });
  await runTest("Caso 5 - /telemetry payload valido", { method: "POST", path: "/telemetry", headers: { authorization: "Bearer abc123" }, body: { temperature: 22.4 } });
  await runTest("Caso 6 - /telemetry payload non valido", { method: "POST", path: "/telemetry", headers: { authorization: "Bearer abc123" }, body: { temperature: "caldo" } });
  await runTest("Caso 7 - /telemetry errore runtime", { method: "POST", path: "/telemetry", headers: { authorization: "Bearer abc123" }, body: { temperature: 150 } });
}

main().catch((error) => {
  console.error("Errore fatale:", error);
  process.exit(1);
});
