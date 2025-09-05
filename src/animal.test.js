import { Animal } from "./animal";

describe("Animal", () => {
  test("Deve retornar um animal", () => {
    const animal = new Animal("Rex", "cão", ["RATO", "BOLA"]);
    expect(animal).toEqual({ nome: "Rex", especie: "cão", brinquedos: ["RATO", "BOLA"] });
  });

  test("Deve rejeitar um animal com nome invalido", () => {
    expect(() => new Animal("", "cão", ["RATO", "BOLA"])).toThrow("Animal invalido");
  });

  test("Deve rejeitar um animal com especie invalido", () => {
    expect(() => new Animal("Rex", "", ["RATO", "BOLA"])).toThrow("Animal invalido");
  });

  test("Deve rejeitar um animal com brinquedos invalido", () => {
    expect(() => new Animal("Rex", "cão", "")).toThrow("Animal invalido");
    expect(() => new Animal("Rex", "cão", [])).toThrow("Animal invalido");
  });
});
