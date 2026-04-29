import App from "./app";
import logger from "./middlewares/logger";
import auth from "./middlewares/auth";
import jsonBodyValidator from "./middlewares/jsonBodyValidator";
import telemetryEnricher from "./middlewares/telemetryEnricher";
import unstableTelemetryProcessor from "./middlewares/unstableTelemetryProcessor";
import statusRoute from "./middlewares/statusRoute";
import devicesRoute from "./middlewares/devicesRoute";
import telemetryRoute from "./middlewares/telemetryRoute";
import notFound from "./middlewares/notFound";
import errorLogger from "./error-middlewares/errorLogger";
import errorHandler from "./error-middlewares/errorHandler";

export default function createApp(): App {
  const app = new App();

  app.use(logger);
  app.use(auth);
  app.use(jsonBodyValidator);
  app.use(telemetryEnricher);
  app.use(unstableTelemetryProcessor);
  app.use(statusRoute);
  app.use(devicesRoute);
  app.use(telemetryRoute);
  app.use(notFound);

  app.useError(errorLogger);
  app.useError(errorHandler);

  return app;
}
