export class Animal {
  nome;
  especie;
  brinquedos;

  constructor(nome, especie, brinquedos) {
    this.validaNome(nome);
    this.validaEspecie(especie);
    this.validaBrinquedos(brinquedos);
    this.nome = nome;
    this.especie = especie;
    this.brinquedos = brinquedos;
  }

  validaNome(nome) {
    if (!nome || !nome.trim()) throw new Error("Animal invalido");
  }

  validaEspecie(especie) {
    if (!especie || !especie.trim()) throw new Error("Animal invalido");
  }

  validaBrinquedos(brinquedos) {
    if (!Array.isArray(brinquedos) || !brinquedos.length) throw new Error("Animal invalido");
  }
}
