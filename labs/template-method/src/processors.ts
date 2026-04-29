import FileProcessor from "./template";

export class UppercaseProcessor extends FileProcessor {
  transform(content: string): string {
    return content.toUpperCase();
  }

  format(processed: string | string[]): string {
    return `OUTPUT: ${processed}`;
  }
}

export class JsonListProcessor extends FileProcessor {
  transform(content: string): string[] {
    return content
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  format(processed: string | string[]): string {
    return JSON.stringify(processed, null, 2);
  }
}
