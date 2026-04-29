import type { Middleware } from "../app";

const logger: Middleware = async (req, _res, next) => {
  console.log(`[LOG] ${req.method} ${req.path}`);
  await next();
};

export default logger;
