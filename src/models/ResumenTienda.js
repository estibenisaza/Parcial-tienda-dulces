export class ResumenTienda {

  #dulces;

  constructor(dulces) {

    this.#dulces = dulces;

  }

  getTotalStock() {

    return this.#dulces.reduce(
      (acc, dulce) => acc + dulce.stock,
      0
    );

  }

  getMasEconomico() {

    return this.#dulces.reduce(
      (menor, dulce) =>
        dulce.precio < menor.precio
          ? dulce
          : menor
    );

  }

  getMasCostoso() {

    return this.#dulces.reduce(
      (mayor, dulce) =>
        dulce.precio > mayor.precio
          ? dulce
          : mayor
    );

  }

}