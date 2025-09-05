export class Animal {
  nome;
  especie;
  brinquedos;

  constructor(nome, especie, brinquedos) {
    this.validaNome(nome);
    this.nome = nome;
    this.especie = especie;
    this.brinquedos = brinquedos;
  }

  validaNome(nome) {
    if (!nome || !nome.trim()) throw new Error("Animal invalido");
  }
}
