// Versione TypeScript della demo monolitica asincrona.
import type { ErrorMiddleware, Middleware, RequestShape, ResponseShape } from "./app";

class AppMonolith {
  private middlewares: Middleware[] = [];
  private errorMiddlewares: ErrorMiddleware[] = [];

  use(middleware: Middleware): void {
    this.middlewares.push(middleware);
  }

  useError(errorMiddleware: ErrorMiddleware): void {
    this.errorMiddlewares.push(errorMiddleware);
  }

  async handle(req: RequestShape, res: ResponseShape): Promise<void> {
    let index = 0;
    let errorIndex = 0;

    const nextError = async (error: Error): Promise<void> => {
      if (errorIndex >= this.errorMiddlewares.length) {
        if (!res.sent) {
          res.statusCode = 500;
          res.send({ error: "Errore interno del server", details: error.message });
        }
        return;
      }

      const errorMiddleware = this.errorMiddlewares[errorIndex++];
      await errorMiddleware(error, req, res, nextError);
    };

    const next = async (): Promise<void> => {
      if (index >= this.middlewares.length) {
        if (!res.sent) {
          res.statusCode = 404;
          res.send({ error: "Nessun middleware ha gestito la richiesta" });
        }
        return;
      }

      const middleware = this.middlewares[index++];

      try {
        await middleware(req, res, next);
      } catch (error) {
        await nextError(error as Error);
      }
    };

    await next();
  }
}
