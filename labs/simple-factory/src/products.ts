export class EmailNotification {
  send(message: string): string {
    return `Email inviata: ${message}`;
  }
}

export class SMSNotification {
  send(message: string): string {
    return `SMS inviato: ${message}`;
  }
}

export class PushNotification {
  send(message: string): string {
    return `Push inviata: ${message}`;
  }
}
