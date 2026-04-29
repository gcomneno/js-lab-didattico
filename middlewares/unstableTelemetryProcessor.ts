import type { Middleware } from "../app";
import sleep from "../utils/sleep";

interface TelemetryBody {
  temperature: number;
  [key: string]: unknown;
}

const unstableTelemetryProcessor: Middleware = async (req, _res, next) => {
  if (req.method === "POST" && req.path === "/telemetry") {
    await sleep(50);

    const body = req.body as TelemetryBody;

    if (body.temperature > 100) {
      throw new Error("Temperatura fuori range");
    }
  }

  await next();
};

export default unstableTelemetryProcessor;
