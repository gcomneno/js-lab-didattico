import LegacySMSService from "./src/adaptee";
import SMSServiceAdapter from "./src/adapter";
import notify from "./src/client";

const legacyService = new LegacySMSService();
const adaptedService = new SMSServiceAdapter(legacyService);
console.log(notify(adaptedService, "Codice OTP: 123456"));
