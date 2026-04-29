import type { ErrorMiddleware } from "../app";

const errorHandler: ErrorMiddleware = async (error, _req, res, _next) => {
  res.statusCode = 500;
  res.send({
    error: "Errore interno del server",
    details: error.message
  });
};

export default errorHandler;
