import LegacySMSService from "./adaptee";

export default class SMSServiceAdapter {
  private legacySMSService: LegacySMSService;

  constructor(legacySMSService: LegacySMSService) {
    this.legacySMSService = legacySMSService;
  }

  send(message: string): string {
    return this.legacySMSService.sendText(message);
  }
}
