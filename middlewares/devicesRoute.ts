import type { Middleware } from "../app";
import sleep from "../utils/sleep";

const devicesRoute: Middleware = async (req, res, next) => {
  if (req.path === "/devices" && req.method === "GET") {
    await sleep(50);

    return res.send([
      { id: "dev-001", status: "online" },
      { id: "dev-002", status: "offline" }
    ]);
  }

  await next();
};

export default devicesRoute;
