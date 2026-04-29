export interface NotifierLike {
  send(message: string): string;
}

export class NotifierDecorator implements NotifierLike {
  protected wrapped: NotifierLike;

  constructor(wrapped: NotifierLike) {
    this.wrapped = wrapped;
  }

  send(message: string): string {
    return this.wrapped.send(message);
  }
}

export class LoggingDecorator extends NotifierDecorator {
  send(message: string): string {
    console.log(`[LOG] Invio messaggio: ${message}`);
    return super.send(message);
  }
}

export class TimestampDecorator extends NotifierDecorator {
  send(message: string): string {
    const enrichedMessage = `[${new Date().toISOString()}] ${message}`;
    return super.send(enrichedMessage);
  }
}

export class RetryDecorator extends NotifierDecorator {
  private maxAttempts: number;

  constructor(wrapped: NotifierLike, maxAttempts = 3) {
    super(wrapped);
    this.maxAttempts = maxAttempts;
  }

  send(message: string): string {
    let lastError: Error | undefined;

    for (let attempt = 1; attempt <= this.maxAttempts; attempt += 1) {
      try {
        return super.send(message);
      } catch (error) {
        lastError = error as Error;
        console.log(`[RETRY] Tentativo ${attempt} fallito: ${lastError.message}`);
      }
    }

    throw lastError;
  }
}
