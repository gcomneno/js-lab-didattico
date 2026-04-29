import { UnstableNotifier } from "./src/notifier";
import { LoggingDecorator, RetryDecorator, TimestampDecorator } from "./src/decorators";

const baseNotifier = new UnstableNotifier(2);
const decoratedNotifier = new RetryDecorator(
  new LoggingDecorator(new TimestampDecorator(baseNotifier)),
  3
);

console.log(decoratedNotifier.send("Sistema avviato correttamente"));
