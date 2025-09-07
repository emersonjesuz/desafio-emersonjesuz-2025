import { Animal } from "./animal";

describe("Animal", () => {
  test("Deve retornar um animal", () => {
    const animal = new Animal("Rex", "cão", ["RATO", "BOLA"]);
    expect(animal).toEqual({ nome: "Rex", especie: "cão", brinquedos: ["RATO", "BOLA"], temBrinquedosSequencia: false });
  });

  test("Deve rejeitar um animal com nome invalido", () => {
    expect(() => new Animal("", "cão", ["RATO", "BOLA"])).toThrow("Animal inválido");
  });

  test("Deve rejeitar um animal com especie invalido", () => {
    expect(() => new Animal("Rex", "", ["RATO", "BOLA"])).toThrow("Animal inválido");
  });

  test("Deve rejeitar um animal com brinquedos invalido", () => {
    expect(() => new Animal("Rex", "cão", "")).toThrow("Animal inválido");
    expect(() => new Animal("Rex", "cão", [])).toThrow("Animal inválido");
  });

  test("Deve retorna um verdadeiro se o metodo checarBrinquedoFavorito receber uma lista valida", () => {
    const animal = new Animal("Rex", "cão", ["RATO", "BOLA"]);
    const brinquedos = ["RATO", "SKATE", "BOLA"];
    const resultado = animal.checarBrinquedoFavorito(brinquedos);
    expect(resultado).toBe(true);
  });

  test("Deve retorna um falso se o metodo checarBrinquedoFavorito receber uma lista invalida", () => {
    const animal = new Animal("Rex", "cão", ["RATO", "BOLA"]);
    const brinquedos = ["BOLA", "RATO", "SKATE"];
    const resultado = animal.checarBrinquedoFavorito(brinquedos);
    expect(resultado).toBe(false);
  });

  test("Deve retorna um verdadeiro se o metodo checarBrinquedoFavorito receber uma lista valida de brinquedos fora de ordem e o animal for o 'Loco'", () => {
    const animal = new Animal("Loco", "jabuti", ["SKATE", "RATO"]);
    const brinquedos = ["BOLA", "RATO", "SKATE"];
    const resultado = animal.checarBrinquedoFavorito(brinquedos);
    expect(resultado).toBe(true);
  });

  test("Deve retorna um falso se o metodo checarBrinquedoFavorito receber uma lista de brinquedos que não agrandem  o animal 'Loco'", () => {
    const animal = new Animal("Loco", "jabuti", ["SKATE", "RATO"]);
    const brinquedos = ["BOLA", "RATO"];
    const resultado = animal.checarBrinquedoFavorito(brinquedos);
    expect(resultado).toBe(false);
  });

  test("Deve retorna um verdadeiro se o metodo separarBrinquedos receber uma lista valida", () => {
    const animal = new Animal("Rex", "cão", ["RATO", "BOLA"]);
    const brinquedos = ["RATO", "SKATE", "BOLA"];
    const resultado = animal.separarBrinquedos(brinquedos);
    expect(resultado).toBe(true);
  });

  test("Deve retorna um falso se o metodo separarBrinquedos receber uma lista invalida", () => {
    const animal = new Animal("Rex", "cão", ["RATO", "BOLA"]);
    const brinquedos = ["BOLA", "RATO", "SKATE"];
    const resultado = animal.separarBrinquedos(brinquedos);
    expect(resultado).toBe(false);
  });

  test("Deve retorna um verdadeiro se o metodo separarBrinquedosDoLoco receber uma lista que tenha todos os brinquedos independente da ordem", () => {
    const animal = new Animal("Loco", "jabuti", ["SKATE", "RATO"]);
    const brinquedos = ["BOLA", "RATO", "SKATE"];
    const resultado = animal.separarBrinquedosDoLoco(brinquedos);
    expect(resultado).toBe(true);
  });

  test("Deve retorna um falso se o metodo separarBrinquedosDoLoco receber uma lista que não tenha todos os brinquedos", () => {
    const animal = new Animal("Loco", "jabuti", ["SKATE", "RATO"]);
    const brinquedos = ["BOLA", "RATO"];
    const resultado = animal.separarBrinquedosDoLoco(brinquedos);
    expect(resultado).toBe(false);
  });
});
