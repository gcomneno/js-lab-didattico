const FileProcessor = require("./template");

// UppercaseProcessor ridefinisce solo i passi variabili.
class UppercaseProcessor extends FileProcessor {
  transform(content) {
    return content.toUpperCase();
  }

  format(processed) {
    return `OUTPUT: ${processed}`;
  }
}

// JsonListProcessor usa sempre lo stesso scheletro, ma con logica diversa.
class JsonListProcessor extends FileProcessor {
  transform(content) {
    return content
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  format(processed) {
    return JSON.stringify(processed, null, 2);
  }
}

module.exports = { UppercaseProcessor, JsonListProcessor };
