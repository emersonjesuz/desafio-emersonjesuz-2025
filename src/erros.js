export class AnimalInvalidoErro extends Error {
  constructor() {
    super("Animal inválido");
  }
}

export class BrinquedoInvalidoErro extends Error {
  constructor() {
    super("Brinquedo inválido");
  }
}
