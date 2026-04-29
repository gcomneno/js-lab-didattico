const { UnstableNotifier } = require("./src/notifier");
const { LoggingDecorator, TimestampDecorator, RetryDecorator } = require("./src/decorators");

// Qui componiamo i decorator come una pila: fuori Retry, poi Logging, poi Timestamp.
const baseNotifier = new UnstableNotifier(2);
const decoratedNotifier = new RetryDecorator(
  new LoggingDecorator(
    new TimestampDecorator(baseNotifier)
  ),
  3
);

const result = decoratedNotifier.send("Sistema avviato correttamente");
console.log(result);
