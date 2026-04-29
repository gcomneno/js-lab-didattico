const test = require("node:test");
const assert = require("node:assert/strict");
const FileProcessor = require("../labs/template-method/src/template");
const { UppercaseProcessor, JsonListProcessor } = require("../labs/template-method/src/processors");

test("UppercaseProcessor trasforma in maiuscolo e formatta l'output", () => {
  const processor = new UppercaseProcessor();
  assert.equal(processor.process("ciao mondo"), "OUTPUT: CIAO MONDO");
});

test("JsonListProcessor trasforma una lista CSV in array JSON formattato", () => {
  const processor = new JsonListProcessor();
  const result = processor.process("mela, pera, banana, kiwi");
  assert.equal(result, JSON.stringify(["mela", "pera", "banana", "kiwi"], null, 2));
});

test("JsonListProcessor ignora spazi e valori vuoti", () => {
  const processor = new JsonListProcessor();
  const result = processor.process(" mela, , pera ,  ,banana ");
  assert.equal(result, JSON.stringify(["mela", "pera", "banana"], null, 2));
});

test("FileProcessor base lancia errore se transform non è implementato", () => {
  const processor = new FileProcessor();
  assert.throws(() => processor.process("ciao"), /Metodo transform\(\) non implementato/);
});

test("Se transform è implementato ma format no, il template lancia errore su format", () => {
  class PartialProcessor extends FileProcessor {
    transform(content) {
      return content.toUpperCase();
    }
  }

  const processor = new PartialProcessor();
  assert.throws(() => processor.process("ciao"), /Metodo format\(\) non implementato/);
});
