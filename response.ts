export interface ResponseShape {
  statusCode: number;
  body: unknown;
  sent: boolean;
  send(payload: unknown): void;
}

export default function createResponse(): ResponseShape {
  return {
    statusCode: 200,
    body: null,
    sent: false,
    send(payload: unknown) {
      if (this.sent) {
        throw new Error("Risposta già inviata");
      }

      this.body = payload;
      this.sent = true;
    }
  };
}
