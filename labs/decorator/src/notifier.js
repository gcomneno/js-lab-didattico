// Notifier è il componente base del pattern Decorator.
class Notifier {
  // send definisce l'operazione minima che tutti i decorator sfrutteranno.
  send(message) {
    return `Notifica inviata: ${message}`;
  }
}

// UnstableNotifier serve per mostrare davvero il RetryDecorator in azione.
class UnstableNotifier {
  constructor(failuresBeforeSuccess = 2) {
    this.failuresBeforeSuccess = failuresBeforeSuccess;
    this.attempts = 0;
  }

  send(message) {
    this.attempts += 1;

    if (this.attempts <= this.failuresBeforeSuccess) {
      throw new Error(`Errore temporaneo al tentativo ${this.attempts}`);
    }

    return `Notifica inviata dopo ${this.attempts} tentativi: ${message}`;
  }
}

module.exports = {
  Notifier,
  UnstableNotifier
};
