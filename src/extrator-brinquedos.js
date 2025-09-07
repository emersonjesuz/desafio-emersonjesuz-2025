import { BrinquedoInvalidoErro } from "./erros";

const BrinquedosEnum = {
  RATO: "RATO",
  BOLA: "BOLA",
  LASER: "LASER",
  CAIXA: "CAIXA",
  NOVELO: "NOVELO",
  SKATE: "SKATE",
};

export class ExtratorBrinquedos {
  static extrair(brinquedosString) {
    if (!brinquedosString.trim()) {
      throw new BrinquedoInvalidoErro();
    }
    const listaBrinquedos = brinquedosString.split(",");
    if (listaBrinquedos.length <= 1) {
      throw new BrinquedoInvalidoErro();
    }
    const brinquedosUnicos = new Set();
    for (const brinquedo of listaBrinquedos) {
      if (!BrinquedosEnum[brinquedo]) {
        throw new BrinquedoInvalidoErro();
      }
      if (brinquedosUnicos.has(brinquedo)) {
        throw new BrinquedoInvalidoErro();
      }
      brinquedosUnicos.add(brinquedo);
    }
    return listaBrinquedos;
  }
}
