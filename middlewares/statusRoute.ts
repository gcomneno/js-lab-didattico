import type { Middleware } from "../app";
import sleep from "../utils/sleep";

const statusRoute: Middleware = async (req, res, next) => {
  if (req.path === "/status" && req.method === "GET") {
    await sleep(50);

    return res.send({
      ok: true,
      service: "iot-backend",
      uptime: "42h"
    });
  }

  await next();
};

export default statusRoute;
