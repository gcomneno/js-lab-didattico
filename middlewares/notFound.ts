import type { Middleware } from "../app";

const notFound: Middleware = async (_req, res, _next) => {
  res.statusCode = 404;
  res.send({ error: "Route non trovata" });
};

export default notFound;
