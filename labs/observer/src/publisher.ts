export interface Subscriber<T = unknown> {
  notify(data: T): void;
}

class Publisher<T = unknown> {
  private subscribers: Set<Subscriber<T>>;

  constructor() {
    this.subscribers = new Set();
  }

  subscribe(subscriber: Subscriber<T>): void {
    if (!subscriber || typeof subscriber.notify !== "function") {
      throw new Error("Subscriber non valido");
    }

    this.subscribers.add(subscriber);
  }

  unsubscribe(subscriber: Subscriber<T>): void {
    this.subscribers.delete(subscriber);
  }

  publish(data: T): void {
    for (const subscriber of this.subscribers) {
      subscriber.notify(data);
    }
  }

  count(): number {
    return this.subscribers.size;
  }
}

export default Publisher;
