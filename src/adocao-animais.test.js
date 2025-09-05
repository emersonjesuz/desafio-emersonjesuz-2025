import { Animal } from "./animal";
import { AdocaoAnimais } from "./adocao-animais";
import { AnimaisMock } from "./animais-mock";

const animaisMock = [...AnimaisMock];
const makeAdocaoAnimais = () => {
  return new AdocaoAnimais(animaisMock);
};

describe("Adoção de animais", () => {
  test("Deve encontrar pessoa para um animal", () => {
    const brinquedosPessoa1 = ["RATO", "BOLA"];
    const brinquedosPessoa2 = ["RATO", "NOVELO"];
    const animais = [new Animal("Fofo", "gato", ["BOLA", "RATO", "LASER"]), new Animal("Rex", "cão", ["RATO", "BOLA"])];
    const resultado = makeAdocaoAnimais().executar(brinquedosPessoa1, brinquedosPessoa2, animais);
    expect(resultado.lista[0]).toBe("Fofo - abrigo");
    expect(resultado.lista[1]).toBe("Rex - pessoa 1");
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test("Deve permanecer todos animais no abrigo se brinquedos não satisfazer os animais", () => {
    const brinquedosPessoa1 = ["RATO", "NOVELO"];
    const brinquedosPessoa2 = ["RATO", "NOVELO"];
    const animais = [new Animal("Fofo", "gato", ["BOLA", "RATO", "LASER"]), new Animal("Rex", "cão", ["RATO", "BOLA"])];
    const resultado = makeAdocaoAnimais().executar(brinquedosPessoa1, brinquedosPessoa2, animais);
    expect(resultado.lista[0]).toBe("Fofo - abrigo");
    expect(resultado.lista[1]).toBe("Rex - abrigo");
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test("Deve permanecer no abrigo se ambas as pessoas tiverem condição de adoção", () => {
    const brinquedosPessoa1 = ["BOLA", "RATO", "LASER"];
    const brinquedosPessoa2 = ["BOLA", "RATO"];
    const animais = [new Animal("Fofo", "gato", ["BOLA", "RATO", "LASER"]), new Animal("Rex", "cão", ["BOLA", "RATO"])];
    const resultado = makeAdocaoAnimais().executar(brinquedosPessoa1, brinquedosPessoa2, animais);
    expect(resultado.lista[0]).toBe("Fofo - pessoa 1");
    expect(resultado.lista[1]).toBe("Rex - abrigo");
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });
});

// O animal vai para a pessoa que mostrar todos seus brinquedos favoritos na ordem desejada
// Uma pessoa pode intercalar brinquedos que o animal queira ou não, desde que estejam na ordem desejada
// Gatos não dividem seus brinquedos
// Se ambas as pessoas tiverem condições de adoção, ninguém fica com o animal (tadinho)
// Uma pessoa não pode levar mais de três animais para casa
// Loco não se importa com a ordem dos seus brinquedos desde que tenha outro animal como companhia
