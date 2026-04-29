import type { Middleware } from "../app";
import sleep from "../utils/sleep";

interface TelemetryBody {
  temperature: number;
  receivedAt?: string;
  source?: string;
  [key: string]: unknown;
}

const telemetryEnricher: Middleware = async (req, _res, next) => {
  if (req.method === "POST" && req.path === "/telemetry") {
    await sleep(150);

    const body = (req.body as TelemetryBody) ?? { temperature: 0 };

    req.body = {
      ...body,
      receivedAt: new Date().toISOString(),
      source: "sensor-gateway-01"
    };
  }

  await next();
};

export default telemetryEnricher;
