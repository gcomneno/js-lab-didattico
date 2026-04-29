// Versione TypeScript della demo sincrona base.
type RequestShape = {
  method: string;
  path: string;
  headers: Record<string, string | undefined>;
};

type ResponseShape = {
  statusCode: number;
  body: unknown;
  sent: boolean;
  send(payload: unknown): void;
};

type Middleware = (req: RequestShape, res: ResponseShape, next: () => void) => void;

class App {
  private middlewares: Middleware[] = [];

  use(middleware: Middleware): void {
    this.middlewares.push(middleware);
  }

  handle(req: RequestShape, res: ResponseShape): void {
    let index = 0;

    const next = (): void => {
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

function createResponse(): ResponseShape {
  return {
    statusCode: 200,
    body: null,
    sent: false,
    send(payload: unknown) {
      if (this.sent) {
        throw new Error("Risposta già inviata");
      }

      this.body = payload;
      this.sent = true;
    }
  };
}

const logger: Middleware = (req, _res, next) => {
  console.log(`[LOG] ${req.method} ${req.path}`);
  next();
};

const auth: Middleware = (req, res, next) => {
  if (!req.headers.authorization) {
    res.statusCode = 401;
    return res.send({ error: "Token mancante" });
  }

  next();
};

const statusRoute: Middleware = (req, res, next) => {
  if (req.path === "/status" && req.method === "GET") {
    return res.send({
      ok: true,
      service: "iot-backend",
      uptime: "42h"
    });
  }

  next();
};

const devicesRoute: Middleware = (req, res, next) => {
  if (req.path === "/devices" && req.method === "GET") {
    return res.send([
      { id: "dev-001", status: "online" },
      { id: "dev-002", status: "offline" }
    ]);
  }

  next();
};

const notFound: Middleware = (_req, res, _next) => {
  res.statusCode = 404;
  res.send({ error: "Route non trovata" });
};

const app = new App();
app.use(logger);
app.use(auth);
app.use(statusRoute);
app.use(devicesRoute);
app.use(notFound);

function runTest(name: string, req: RequestShape): void {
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
