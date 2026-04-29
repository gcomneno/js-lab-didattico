import type { ErrorMiddleware } from "../app";

const errorLogger: ErrorMiddleware = async (error, req, _res, next) => {
  console.error(`[ERROR] ${req.method} ${req.path} -> ${error.message}`);
  await next(error);
};

export default errorLogger;
