import type { Middleware, RequestShape } from "../app";

interface TelemetryBody {
  temperature: number;
  [key: string]: unknown;
}

const jsonBodyValidator: Middleware = async (req, res, next) => {
  if (req.method === "POST" && req.path === "/telemetry") {
    const body = req.body as TelemetryBody | undefined;

    if (!body || typeof body.temperature !== "number") {
      res.statusCode = 400;
      return res.send({ error: "Payload non valido" });
    }
  }

  await next();
};

export default jsonBodyValidator;
