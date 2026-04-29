const { EmailNotification, SMSNotification, PushNotification } = require("./products");

// NotificationCreator definisce il factory method da specializzare.
class NotificationCreator {
  createNotification() {
    throw new Error("Factory Method non implementato");
  }

  // send mostra il vantaggio del pattern: il client usa il creator, non il product diretto.
  send(message) {
    const notification = this.createNotification();
    return notification.send(message);
  }
}

class EmailNotificationCreator extends NotificationCreator {
  createNotification() {
    return new EmailNotification();
  }
}

class SMSNotificationCreator extends NotificationCreator {
  createNotification() {
    return new SMSNotification();
  }
}

class PushNotificationCreator extends NotificationCreator {
  createNotification() {
    return new PushNotification();
  }
}

module.exports = {
  NotificationCreator,
  EmailNotificationCreator,
  SMSNotificationCreator,
  PushNotificationCreator
};
