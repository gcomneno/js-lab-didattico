// Il context usa una strategy ma non conosce i dettagli dell'algoritmo.
class ShippingCostCalculator {
  constructor(strategy) {
    this.strategy = strategy;
  }

  // setStrategy permette di cambiare algoritmo a runtime.
  setStrategy(strategy) {
    this.strategy = strategy;
  }

  calculate(order) {
    if (!this.strategy || typeof this.strategy.calculate !== "function") {
      throw new Error("Strategia di spedizione non valida");
    }

    return this.strategy.calculate(order);
  }
}

module.exports = ShippingCostCalculator;
