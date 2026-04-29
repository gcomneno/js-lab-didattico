// I product concreti hanno la stessa interfaccia pubblica: send(message).
class EmailNotification {
  send(message) {
    return `Email inviata: ${message}`;
  }
}

class SMSNotification {
  send(message) {
    return `SMS inviato: ${message}`;
  }
}

class PushNotification {
  send(message) {
    return `Push inviata: ${message}`;
  }
}

module.exports = { EmailNotification, SMSNotification, PushNotification };
