// LegacySMSService è il vecchio servizio che non parla l'interfaccia attesa dal client.
class LegacySMSService {
  sendText(text) {
    return `Legacy SMS inviato: ${text}`;
  }
}

module.exports = LegacySMSService;
