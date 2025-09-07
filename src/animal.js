import { AnimalInvalidoErro } from "./erros";

export class Animal {
  nome;
  especie;
  brinquedos;
  temBrinquedosSequencia;

  constructor(nome, especie, brinquedos) {
    this.validaNome(nome);
    this.validaEspecie(especie);
    this.validaBrinquedos(brinquedos);
    this.nome = nome;
    this.especie = especie;
    this.brinquedos = brinquedos;
    this.temBrinquedosSequencia = false;
  }

  validaNome(nome) {
    if (!nome || !nome.trim()) throw new AnimalInvalidoErro();
  }

  validaEspecie(especie) {
    if (!especie || !especie.trim()) throw new AnimalInvalidoErro();
  }

  validaBrinquedos(brinquedos) {
    if (!Array.isArray(brinquedos) || !brinquedos.length) throw new AnimalInvalidoErro();
  }

  checarBrinquedoFavorito(brinquedos) {
    this.temBrinquedosSequencia = this.separarBrinquedos(brinquedos);
    if (this.nome === "Loco" && !this.temBrinquedosSequencia) {
      return this.separarBrinquedosDoLoco(brinquedos);
    }
    return this.temBrinquedosSequencia;
  }
  separarBrinquedos(brinquedos) {
    let index = 0;
    for (const brinquedo of brinquedos) {
      if (brinquedo === this.brinquedos[index]) {
        index++;
      }
      if (index === this.brinquedos.length) return true;
    }
    return false;
  }
  separarBrinquedosDoLoco(brinquedos) {
    return this.brinquedos.every((brinquedo) => brinquedos.includes(brinquedo));
  }
}
