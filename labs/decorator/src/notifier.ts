export class Notifier {
  send(message: string): string {
    return `Notifica inviata: ${message}`;
  }
}

export class UnstableNotifier {
  private failuresBeforeSuccess: number;
  private attempts: number;

  constructor(failuresBeforeSuccess = 2) {
    this.failuresBeforeSuccess = failuresBeforeSuccess;
    this.attempts = 0;
  }

  send(message: string): string {
    this.attempts += 1;

    if (this.attempts <= this.failuresBeforeSuccess) {
      throw new Error(`Errore temporaneo al tentativo ${this.attempts}`);
    }

    return `Notifica inviata dopo ${this.attempts} tentativi: ${message}`;
  }
}
