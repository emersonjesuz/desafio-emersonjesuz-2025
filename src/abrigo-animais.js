import { AnimaisMock } from "./animais-mock";

class AbrigoAnimais {
  animaisDoAbrigo;

  constructor() {
    this.animaisDoAbrigo = AnimaisMock;
  }
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {}
}

const BrinquedosEnum = {
  RATO: "RATO",
  BOLA: "BOLA",
  LASER: "LASER",
  CAIXA: "CAIXA",
  NOVELO: "NOVELO",
  SKATE: "SKATE",
};

class ExtratorBrinquedos {
  static extrair(brinquedosString) {
    if (!brinquedosString) throw new Error("Brinquedo inválido");
    const listaBrinquedos = brinquedosString.split(",");
    if (listaBrinquedos.length <= 1) throw new Error("Brinquedo inválido");
    const brinquedosUnicos = new Set();
    for (const brinquedo of listaBrinquedos) {
      if (!BrinquedosEnum[brinquedo]) {
        throw new Error("Brinquedo inválido");
      }
      if (brinquedosUnicos.has(brinquedo)) {
        throw new Error("Brinquedo inválido");
      }
      brinquedosUnicos.add(brinquedo);
    }
    return listaBrinquedos;
  }
}

export { AbrigoAnimais as AbrigoAnimais, ExtratorBrinquedos };
