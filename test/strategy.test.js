const test = require("node:test");
const assert = require("node:assert/strict");
const ShippingCostCalculator = require("../labs/strategy/src/context");
const { StandardShipping, ExpressShipping, FreeShipping } = require("../labs/strategy/src/strategies");

test("StandardShipping calcola 10 sotto i 50 euro", () => {
  const calculator = new ShippingCostCalculator(new StandardShipping());
  assert.equal(calculator.calculate({ total: 30 }), 10);
});

test("StandardShipping calcola 5 da 50 euro in su", () => {
  const calculator = new ShippingCostCalculator(new StandardShipping());
  assert.equal(calculator.calculate({ total: 80 }), 5);
});

test("ExpressShipping calcola 25 sotto i 100 euro", () => {
  const calculator = new ShippingCostCalculator(new ExpressShipping());
  assert.equal(calculator.calculate({ total: 80 }), 25);
});

test("ExpressShipping calcola 15 da 100 euro in su", () => {
  const calculator = new ShippingCostCalculator(new ExpressShipping());
  assert.equal(calculator.calculate({ total: 120 }), 15);
});

test("FreeShipping calcola sempre 0", () => {
  const calculator = new ShippingCostCalculator(new FreeShipping());
  assert.equal(calculator.calculate({ total: 999 }), 0);
});

test("Il context può cambiare strategy a runtime", () => {
  const calculator = new ShippingCostCalculator(new StandardShipping());
  assert.equal(calculator.calculate({ total: 80 }), 5);
  calculator.setStrategy(new ExpressShipping());
  assert.equal(calculator.calculate({ total: 80 }), 25);
  calculator.setStrategy(new FreeShipping());
  assert.equal(calculator.calculate({ total: 80 }), 0);
});

test("Il context lancia errore se la strategy non è valida", () => {
  const calculator = new ShippingCostCalculator(null);
  assert.throws(() => calculator.calculate({ total: 80 }), /Strategia di spedizione non valida/);
});
