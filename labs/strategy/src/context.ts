import type { Order, ShippingStrategy } from "./strategies";

class ShippingCostCalculator {
  private strategy: ShippingStrategy | null;

  constructor(strategy: ShippingStrategy | null) {
    this.strategy = strategy;
  }

  setStrategy(strategy: ShippingStrategy): void {
    this.strategy = strategy;
  }

  calculate(order: Order): number {
    if (!this.strategy || typeof this.strategy.calculate !== "function") {
      throw new Error("Strategia di spedizione non valida");
    }

    return this.strategy.calculate(order);
  }
}

export default ShippingCostCalculator;
