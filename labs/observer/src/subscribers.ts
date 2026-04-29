import type { Subscriber } from "./publisher";

export class LoggingSubscriber<T = unknown> implements Subscriber<T> {
  notify(data: T): void {
    console.log("[EVENT]", data);
  }
}

export class CollectingSubscriber<T = unknown> implements Subscriber<T> {
  private events: T[] = [];

  notify(data: T): void {
    this.events.push(data);
  }

  getEvents(): T[] {
    return [...this.events];
  }
}
