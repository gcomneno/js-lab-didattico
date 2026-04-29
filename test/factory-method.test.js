const test = require("node:test");
const assert = require("node:assert/strict");
const { NotificationCreator, EmailNotificationCreator, SMSNotificationCreator, PushNotificationCreator } = require("../labs/factory-method/src/creators");
const { EmailNotification, SMSNotification, PushNotification } = require("../labs/factory-method/src/products");

test("EmailNotification invia il messaggio corretto", () => {
  const notification = new EmailNotification();
  assert.equal(notification.send("Ciao"), "Email inviata: Ciao");
});

test("SMSNotification invia il messaggio corretto", () => {
  const notification = new SMSNotification();
  assert.equal(notification.send("OTP"), "SMS inviato: OTP");
});

test("PushNotification invia il messaggio corretto", () => {
  const notification = new PushNotification();
  assert.equal(notification.send("Alert"), "Push inviata: Alert");
});

test("EmailNotificationCreator crea e usa EmailNotification", () => {
  const creator = new EmailNotificationCreator();
  assert.equal(creator.send("Benvenuto"), "Email inviata: Benvenuto");
});

test("SMSNotificationCreator crea e usa SMSNotification", () => {
  const creator = new SMSNotificationCreator();
  assert.equal(creator.send("123456"), "SMS inviato: 123456");
});

test("PushNotificationCreator crea e usa PushNotification", () => {
  const creator = new PushNotificationCreator();
  assert.equal(creator.send("Nuovo messaggio"), "Push inviata: Nuovo messaggio");
});

test("NotificationCreator base lancia errore se il factory method non è implementato", () => {
  const creator = new NotificationCreator();
  assert.throws(() => creator.createNotification(), /Factory Method non implementato/);
});

test("NotificationCreator.send fallisce se il factory method non è implementato", () => {
  const creator = new NotificationCreator();
  assert.throws(() => creator.send("Test"), /Factory Method non implementato/);
});
