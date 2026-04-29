// NotifierDecorator è il wrapper base: conserva un riferimento all'oggetto decorato.
class NotifierDecorator {
  constructor(wrapped) {
    this.wrapped = wrapped;
  }

  // Di default delega direttamente al componente wrappato.
  send(message) {
    return this.wrapped.send(message);
  }
}

// LoggingDecorator aggiunge solo logging, senza cambiare l'interfaccia.
class LoggingDecorator extends NotifierDecorator {
  send(message) {
    console.log(`[LOG] Invio messaggio: ${message}`);
    return super.send(message);
  }
}

// TimestampDecorator modifica il messaggio prima di delegarlo.
class TimestampDecorator extends NotifierDecorator {
  send(message) {
    const enrichedMessage = `[${new Date().toISOString()}] ${message}`;
    return super.send(enrichedMessage);
  }
}

// RetryDecorator riprova più volte se il componente interno fallisce.
class RetryDecorator extends NotifierDecorator {
  constructor(wrapped, maxAttempts = 3) {
    super(wrapped);
    this.maxAttempts = maxAttempts;
  }

  send(message) {
    let lastError;

    for (let attempt = 1; attempt <= this.maxAttempts; attempt += 1) {
      try {
        return super.send(message);
      } catch (error) {
        lastError = error;
        console.log(`[RETRY] Tentativo ${attempt} fallito: ${error.message}`);
      }
    }

    throw lastError;
  }
}

module.exports = {
  NotifierDecorator,
  LoggingDecorator,
  TimestampDecorator,
  RetryDecorator
};
