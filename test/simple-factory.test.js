const test = require("node:test");
const assert = require("node:assert/strict");
const createNotification = require("../labs/simple-factory/src/factory");
const { EmailNotification, SMSNotification, PushNotification } = require("../labs/simple-factory/src/products");

test("EmailNotification invia il messaggio corretto", () => {
  assert.equal(new EmailNotification().send("Ciao"), "Email inviata: Ciao");
});

test("SMSNotification invia il messaggio corretto", () => {
  assert.equal(new SMSNotification().send("OTP"), "SMS inviato: OTP");
});

test("PushNotification invia il messaggio corretto", () => {
  assert.equal(new PushNotification().send("Alert"), "Push inviata: Alert");
});

test("createNotification('email') restituisce un'istanza EmailNotification", () => {
  const notification = createNotification("email");
  assert.ok(notification instanceof EmailNotification);
  assert.equal(notification.send("Benvenuto"), "Email inviata: Benvenuto");
});

test("createNotification('sms') restituisce un'istanza SMSNotification", () => {
  const notification = createNotification("sms");
  assert.ok(notification instanceof SMSNotification);
  assert.equal(notification.send("123456"), "SMS inviato: 123456");
});

test("createNotification('push') restituisce un'istanza PushNotification", () => {
  const notification = createNotification("push");
  assert.ok(notification instanceof PushNotification);
  assert.equal(notification.send("Nuovo messaggio"), "Push inviata: Nuovo messaggio");
});

test("la factory lancia errore con tipo non supportato", () => {
  assert.throws(() => createNotification("fax"), /Tipo di notifica non supportato: fax/);
});
