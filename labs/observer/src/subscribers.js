// LoggingSubscriber reagisce agli eventi stampandoli a schermo.
class LoggingSubscriber {
  notify(data) {
    console.log("[EVENT]", data);
  }
}

// CollectingSubscriber conserva gli eventi ricevuti per ispezione successiva.
class CollectingSubscriber {
  constructor() {
    this.events = [];
  }

  notify(data) {
    this.events.push(data);
  }

  getEvents() {
    return [...this.events];
  }
}

module.exports = { LoggingSubscriber, CollectingSubscriber };
