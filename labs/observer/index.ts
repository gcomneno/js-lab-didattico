import Publisher from "./src/publisher";
import { CollectingSubscriber, LoggingSubscriber } from "./src/subscribers";

type EventPayload = { type: string; value: string | number };

const publisher = new Publisher<EventPayload>();
const logger = new LoggingSubscriber<EventPayload>();
const collector = new CollectingSubscriber<EventPayload>();

publisher.subscribe(logger);
publisher.subscribe(collector);
console.log("Subscriber attivi:", publisher.count());
publisher.publish({ type: "telemetry", value: 21.7 });
publisher.unsubscribe(logger);
console.log("Subscriber attivi dopo unsubscribe:", publisher.count());
publisher.publish({ type: "status", value: "online" });
console.log("Eventi raccolti dal collector:", collector.getEvents());
