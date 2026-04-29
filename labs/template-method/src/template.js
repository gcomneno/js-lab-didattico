// FileProcessor definisce lo scheletro dell'algoritmo nel metodo process.
class FileProcessor {
  process(input) {
    const content = this.read(input);
    const processed = this.transform(content);
    return this.format(processed);
  }

  // read ha un default semplice e può essere ereditato così com'è.
  read(input) {
    return input;
  }

  // transform va implementato dalle sottoclassi.
  transform() {
    throw new Error("Metodo transform() non implementato");
  }

  // format va implementato dalle sottoclassi.
  format() {
    throw new Error("Metodo format() non implementato");
  }
}

module.exports = FileProcessor;
