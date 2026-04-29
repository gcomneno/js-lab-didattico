import {
  EmailNotificationCreator,
  PushNotificationCreator,
  SMSNotificationCreator
} from "./src/creators";

const emailCreator = new EmailNotificationCreator();
const smsCreator = new SMSNotificationCreator();
const pushCreator = new PushNotificationCreator();

console.log(emailCreator.send("Benvenuto!"));
console.log(smsCreator.send("Codice OTP: 123456"));
console.log(pushCreator.send("Hai una nuova notifica"));
