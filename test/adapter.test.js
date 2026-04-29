const test = require("node:test");
const assert = require("node:assert/strict");
const LegacySMSService = require("../labs/adapter/src/adaptee");
const SMSServiceAdapter = require("../labs/adapter/src/adapter");
const notify = require("../labs/adapter/src/client");

test("LegacySMSService espone sendText", () => {
  const legacyService = new LegacySMSService();
  assert.equal(legacyService.sendText("Ciao"), "Legacy SMS inviato: Ciao");
});

test("SMSServiceAdapter traduce send in sendText", () => {
  const adapter = new SMSServiceAdapter(new LegacySMSService());
  assert.equal(adapter.send("OTP 123456"), "Legacy SMS inviato: OTP 123456");
});

test("Il client notify funziona con un servizio adattato", () => {
  const adapter = new SMSServiceAdapter(new LegacySMSService());
  assert.equal(notify(adapter, "Messaggio importante"), "Legacy SMS inviato: Messaggio importante");
});

test("Il client lancia errore con un servizio non compatibile", () => {
  const legacyService = new LegacySMSService();
  assert.throws(() => notify(legacyService, "Test"), /Servizio di notifica non compatibile/);
});

test("L'adapter rende compatibile il servizio legacy col client", () => {
  const adapter = new SMSServiceAdapter(new LegacySMSService());
  assert.doesNotThrow(() => notify(adapter, "Bridge OK"));
});
