export interface Order {
  total: number;
}

export interface ShippingStrategy {
  calculate(order: Order): number;
}

export class StandardShipping implements ShippingStrategy {
  calculate(order: Order): number {
    return order.total >= 50 ? 5 : 10;
  }
}

export class ExpressShipping implements ShippingStrategy {
  calculate(order: Order): number {
    return order.total >= 100 ? 15 : 25;
  }
}

export class FreeShipping implements ShippingStrategy {
  calculate(_order: Order): number {
    return 0;
  }
}
