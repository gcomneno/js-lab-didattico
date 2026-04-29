import type { Middleware } from "../app";

const auth: Middleware = async (req, res, next) => {
  if (!req.headers.authorization) {
    res.statusCode = 401;
    return res.send({ error: "Token mancante" });
  }

  await next();
};

export default auth;
