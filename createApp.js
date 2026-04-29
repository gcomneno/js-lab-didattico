// createApp costruisce e collega tutti i middleware in ordine.
const App = require("./app");
const logger = require("./middlewares/logger");
const auth = require("./middlewares/auth");
const jsonBodyValidator = require("./middlewares/jsonBodyValidator");
const telemetryEnricher = require("./middlewares/telemetryEnricher");
const unstableTelemetryProcessor = require("./middlewares/unstableTelemetryProcessor");
const statusRoute = require("./middlewares/statusRoute");
const devicesRoute = require("./middlewares/devicesRoute");
const telemetryRoute = require("./middlewares/telemetryRoute");
const notFound = require("./middlewares/notFound");
const errorLogger = require("./error-middlewares/errorLogger");
const errorHandler = require("./error-middlewares/errorHandler");

function createApp() {
  const app = new App();

  // L'ordine conta: prima logging e auth, poi validazione, poi enrich, poi route.
  app.use(logger);
  app.use(auth);
  app.use(jsonBodyValidator);
  app.use(telemetryEnricher);
  app.use(unstableTelemetryProcessor);
  app.use(statusRoute);
  app.use(devicesRoute);
  app.use(telemetryRoute);
  app.use(notFound);

  // Gli error middleware vivono in una pipeline separata.
  app.useError(errorLogger);
  app.useError(errorHandler);

  return app;
}

module.exports = createApp;
