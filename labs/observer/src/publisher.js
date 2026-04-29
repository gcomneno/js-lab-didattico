// Publisher mantiene l'elenco dei subscriber iscritti.
class Publisher {
  constructor() {
    // Set evita automaticamente duplicati.
    this.subscribers = new Set();
  }

  subscribe(subscriber) {
    if (!subscriber || typeof subscriber.notify !== "function") {
      throw new Error("Subscriber non valido");
    }

    this.subscribers.add(subscriber);
  }

  unsubscribe(subscriber) {
    this.subscribers.delete(subscriber);
  }

  publish(data) {
    for (const subscriber of this.subscribers) {
      subscriber.notify(data);
    }
  }

  count() {
    return this.subscribers.size;
  }
}

module.exports = Publisher;
