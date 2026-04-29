const ShippingCostCalculator = require("./src/context");
const { StandardShipping, ExpressShipping, FreeShipping } = require("./src/strategies");

const order = { total: 80 };
const calculator = new ShippingCostCalculator(new StandardShipping());

console.log("Ordine:", order);
console.log("Spedizione standard:", calculator.calculate(order));
calculator.setStrategy(new ExpressShipping());
console.log("Spedizione express:", calculator.calculate(order));
calculator.setStrategy(new FreeShipping());
console.log("Spedizione gratuita:", calculator.calculate(order));
