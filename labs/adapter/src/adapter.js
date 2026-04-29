// SMSServiceAdapter traduce l'interfaccia legacy in quella che il client si aspetta.
class SMSServiceAdapter {
  constructor(legacySMSService) {
    this.legacySMSService = legacySMSService;
  }

  // Il client vuole send(message), quindi qui adattiamo verso sendText(text).
  send(message) {
    return this.legacySMSService.sendText(message);
  }
}

module.exports = SMSServiceAdapter;
