export interface NotificationProduct {
  send(message: string): string;
}

export class EmailNotification implements NotificationProduct {
  send(message: string): string {
    return `Email inviata: ${message}`;
  }
}

export class SMSNotification implements NotificationProduct {
  send(message: string): string {
    return `SMS inviato: ${message}`;
  }
}

export class PushNotification implements NotificationProduct {
  send(message: string): string {
    return `Push inviata: ${message}`;
  }
}
