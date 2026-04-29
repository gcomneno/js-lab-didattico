const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { Notifier, UnstableNotifier } = require("../labs/decorator/src/notifier");
const { LoggingDecorator, TimestampDecorator, RetryDecorator } = require("../labs/decorator/src/decorators");

const originalConsoleLog = console.log;
const originalConsoleError = console.error;

before(() => {
  if (process.env.DEBUG_TESTS === "1") {
    return;
  }

  console.log = () => {};
  console.error = () => {};
});

after(() => {
  console.log = originalConsoleLog;
  console.error = originalConsoleError;
});

test("Notifier base invia il messaggio", () => {
  const notifier = new Notifier();
  assert.equal(notifier.send("Ciao"), "Notifica inviata: Ciao");
});

test("TimestampDecorator arricchisce il messaggio con timestamp", () => {
  const notifier = new TimestampDecorator(new Notifier());
  const result = notifier.send("Ciao");
  assert.match(result, /^Notifica inviata: \[\d{4}-\d{2}-\d{2}T.*\] Ciao$/);
});

test("RetryDecorator ritenta e poi riesce", () => {
  const notifier = new RetryDecorator(new TimestampDecorator(new UnstableNotifier(2)), 3);
  const result = notifier.send("Sistema avviato");
  assert.match(result, /^Notifica inviata dopo 3 tentativi: \[\d{4}-\d{2}-\d{2}T.*\] Sistema avviato$/);
});

test("RetryDecorator rilancia l'errore se supera i tentativi massimi", () => {
  const notifier = new RetryDecorator(new UnstableNotifier(5), 3);
  assert.throws(() => notifier.send("Messaggio"), /Errore temporaneo al tentativo 3/);
});

test("LoggingDecorator delega correttamente al notifier wrappato", () => {
  const notifier = new LoggingDecorator(new Notifier());
  assert.equal(notifier.send("Ping"), "Notifica inviata: Ping");
});
