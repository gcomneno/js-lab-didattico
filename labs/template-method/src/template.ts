export default class FileProcessor {
  process(input: string): string {
    const content = this.read(input);
    const processed = this.transform(content);
    return this.format(processed);
  }

  read(input: string): string {
    return input;
  }

  transform(_content: string): string | string[] {
    throw new Error("Metodo transform() non implementato");
  }

  format(_processed: string | string[]): string {
    throw new Error("Metodo format() non implementato");
  }
}
