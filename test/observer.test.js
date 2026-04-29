const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const Publisher = require("../labs/observer/src/publisher");
const { LoggingSubscriber, CollectingSubscriber } = require("../labs/observer/src/subscribers");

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

test("Publisher parte senza subscriber", () => {
  const publisher = new Publisher();
  assert.equal(publisher.count(), 0);
});

test("subscribe aggiunge un subscriber valido", () => {
  const publisher = new Publisher();
  const collector = new CollectingSubscriber();
  publisher.subscribe(collector);
  assert.equal(publisher.count(), 1);
});

test("subscribe lancia errore con subscriber non valido", () => {
  const publisher = new Publisher();
  assert.throws(() => publisher.subscribe({}), /Subscriber non valido/);
});

test("publish notifica i subscriber iscritti", () => {
  const publisher = new Publisher();
  const collector = new CollectingSubscriber();
  publisher.subscribe(collector);
  publisher.publish({ type: "telemetry", value: 42 });
  assert.deepEqual(collector.getEvents(), [{ type: "telemetry", value: 42 }]);
});

test("unsubscribe rimuove il subscriber", () => {
  const publisher = new Publisher();
  const collector = new CollectingSubscriber();
  publisher.subscribe(collector);
  publisher.unsubscribe(collector);
  assert.equal(publisher.count(), 0);
});

test("dopo unsubscribe il subscriber non riceve più eventi", () => {
  const publisher = new Publisher();
  const collector = new CollectingSubscriber();
  publisher.subscribe(collector);
  publisher.publish({ type: "status", value: "online" });
  publisher.unsubscribe(collector);
  publisher.publish({ type: "status", value: "offline" });
  assert.deepEqual(collector.getEvents(), [{ type: "status", value: "online" }]);
});

test("più subscriber ricevono lo stesso evento", () => {
  const publisher = new Publisher();
  const collector1 = new CollectingSubscriber();
  const collector2 = new CollectingSubscriber();
  publisher.subscribe(collector1);
  publisher.subscribe(collector2);
  publisher.publish({ type: "telemetry", value: 21.7 });
  assert.deepEqual(collector1.getEvents(), [{ type: "telemetry", value: 21.7 }]);
  assert.deepEqual(collector2.getEvents(), [{ type: "telemetry", value: 21.7 }]);
});

test("LoggingSubscriber implementa notify senza rompere publish", () => {
  const publisher = new Publisher();
  const logger = new LoggingSubscriber();
  publisher.subscribe(logger);
  assert.doesNotThrow(() => publisher.publish({ type: "ping", value: true }));
});
