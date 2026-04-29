import { JsonListProcessor, UppercaseProcessor } from "./src/processors";

const upper = new UppercaseProcessor();
const json = new JsonListProcessor();

console.log(upper.process("ciao mondo"));
console.log(json.process("mela, pera, banana, kiwi"));
