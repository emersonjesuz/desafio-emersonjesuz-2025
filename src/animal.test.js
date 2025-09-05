import { Animal } from "./animal";

describe("Animal", () => {
  test("Deve retornar um animal", () => {
    const animal = new Animal("Rex", "cão", ["RATO", "BOLA"]);
    expect(animal).toEqual({ nome: "Rex", especie: "cão", brinquedos: ["RATO", "BOLA"] });
  });
});
