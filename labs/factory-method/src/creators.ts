import {
  EmailNotification,
  PushNotification,
  SMSNotification,
  type NotificationProduct
} from "./products";

export class NotificationCreator {
  createNotification(): NotificationProduct {
    throw new Error("Factory Method non implementato");
  }

  send(message: string): string {
    const notification = this.createNotification();
    return notification.send(message);
  }
}

export class EmailNotificationCreator extends NotificationCreator {
  createNotification(): NotificationProduct {
    return new EmailNotification();
  }
}

export class SMSNotificationCreator extends NotificationCreator {
  createNotification(): NotificationProduct {
    return new SMSNotification();
  }
}

export class PushNotificationCreator extends NotificationCreator {
  createNotification(): NotificationProduct {
    return new PushNotification();
  }
}
