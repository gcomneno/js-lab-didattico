const { EmailNotification, SMSNotification, PushNotification } = require("./products");

// Simple Factory: una funzione centrale decide cosa istanziare.
function createNotification(type) {
  switch (type) {
    case "email":
      return new EmailNotification();
    case "sms":
      return new SMSNotification();
    case "push":
      return new PushNotification();
    default:
      throw new Error(`Tipo di notifica non supportato: ${type}`);
  }
}

module.exports = createNotification;
