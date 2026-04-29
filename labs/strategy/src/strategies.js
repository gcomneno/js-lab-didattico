// Ogni strategy espone lo stesso metodo calculate(order), ma con algoritmo diverso.
class StandardShipping {
  calculate(order) {
    return order.total >= 50 ? 5 : 10;
  }
}

class ExpressShipping {
  calculate(order) {
    return order.total >= 100 ? 15 : 25;
  }
}

class FreeShipping {
  calculate(order) {
    return 0;
  }
}

module.exports = { StandardShipping, ExpressShipping, FreeShipping };
