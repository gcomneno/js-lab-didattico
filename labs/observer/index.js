const Publisher = require("./src/publisher");
const { LoggingSubscriber, CollectingSubscriber } = require("./src/subscribers");

const publisher = new Publisher();
const logger = new LoggingSubscriber();
const collector = new CollectingSubscriber();

publisher.subscribe(logger);
publisher.subscribe(collector);
console.log("Subscriber attivi:", publisher.count());
publisher.publish({ type: "telemetry", value: 21.7 });
publisher.unsubscribe(logger);
console.log("Subscriber attivi dopo unsubscribe:", publisher.count());
publisher.publish({ type: "status", value: "online" });
console.log("Eventi raccolti dal collector:", collector.getEvents());
