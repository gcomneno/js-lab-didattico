export default class LegacySMSService {
  sendText(text: string): string {
    return `Legacy SMS inviato: ${text}`;
  }
}
