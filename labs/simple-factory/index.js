const createNotification = require("./src/factory");

const email = createNotification("email");
const sms = createNotification("sms");
const push = createNotification("push");

console.log(email.send("Benvenuto!"));
console.log(sms.send("Codice OTP: 123456"));
console.log(push.send("Hai una nuova notifica"));
