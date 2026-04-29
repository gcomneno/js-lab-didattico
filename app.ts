// Un payload di risposta qualsiasi: usiamo unknown per essere espliciti ma flessibili.
export interface ResponseShape {
  statusCode: number;
  body: unknown;
  sent: boolean;
  send(payload: unknown): void;
}

// La request minima che ci basta per i nostri esempi.
export interface RequestShape {
  method: string;
  path: string;
  headers: Record<string, string | undefined>;
  body?: unknown;
}

// Firma di un middleware normale.
export type Middleware = (
  req: RequestShape,
  res: ResponseShape,
  next: () => Promise<void>
) => Promise<void> | void;

// Firma di un middleware di errore.
export type ErrorMiddleware = (
  error: Error,
  req: RequestShape,
  res: ResponseShape,
  next: (error: Error) => Promise<void>
) => Promise<void> | void;

// La classe App è la stessa del file JS, ma qui rendiamo espliciti i tipi.
class App {
  // Lista dei middleware normali.
  private middlewares: Middleware[];
  // Lista dei middleware di errore.
  private errorMiddlewares: ErrorMiddleware[];

  constructor() {
    this.middlewares = [];
    this.errorMiddlewares = [];
  }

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
          res.send({
            error: "Errore interno del server",
            details: error.message
          });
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

export default App;
