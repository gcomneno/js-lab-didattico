import type { Middleware } from "../app";
import sleep from "../utils/sleep";

const telemetryRoute: Middleware = async (req, res, next) => {
  if (req.method === "POST" && req.path === "/telemetry") {
    await sleep(100);

    return res.send({
      received: true,
      telemetry: req.body
    });
  }

  await next();
};

export default telemetryRoute;
