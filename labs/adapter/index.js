const LegacySMSService = require("./src/adaptee");
const SMSServiceAdapter = require("./src/adapter");
const notify = require("./src/client");

const legacyService = new LegacySMSService();
const adaptedService = new SMSServiceAdapter(legacyService);
const result = notify(adaptedService, "Codice OTP: 123456");

console.log(result);
