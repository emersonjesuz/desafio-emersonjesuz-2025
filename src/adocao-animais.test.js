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

  test("Deve impedir que uma pessoa leve mais de 3 animais", () => {
    const brinquedosPessoa1 = ["SKATE", "RATO", "BOLA", "LASER", "CAIXA", "NOVELO"];
    const brinquedosPessoa2 = ["BOLA", "RATO"];
    const animais = [
      new Animal("Bola", "cão", ["CAIXA", "NOVELO"]),
      new Animal("Bebe", "cão", ["RATO", "BOLA", "LASER"]),
      new Animal("Loco", "jabuti", ["SKATE", "RATO"]),
      new Animal("Rex", "cão", ["RATO", "BOLA"]),
    ];
    const resultado = makeAdocaoAnimais().executar(brinquedosPessoa1, brinquedosPessoa2, animais);
    expect(resultado.lista[0]).toBe("Bebe - pessoa 1");
    expect(resultado.lista[1]).toBe("Bola - pessoa 1");
    expect(resultado.lista[2]).toBe("Loco - pessoa 1");
    expect(resultado.lista[3]).toBe("Rex - abrigo");
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  test("Deve garantir que dois gatos não disputem os mesmos brinquedos", () => {
    const brinquedosPessoa1 = ["BOLA", "RATO", "LASER", "CAIXA"];
    const brinquedosPessoa2 = ["CAIXA", "NOVELO"];
    const animais = [
      new Animal("Mimi", "gato", ["BOLA", "LASER"]),
      new Animal("Fofo", "gato", ["BOLA", "RATO", "LASER"]),
      new Animal("Zero", "gato", ["CAIXA", "NOVELO"]),
    ];
    const resultado = makeAdocaoAnimais().executar(brinquedosPessoa1, brinquedosPessoa2, animais);
    expect(resultado.lista[0]).toBe("Fofo - abrigo");
    expect(resultado.lista[1]).toBe("Mimi - pessoa 1");
    expect(resultado.lista[2]).toBe("Zero - pessoa 2");
    expect(resultado.lista.length).toBe(3);
    expect(resultado.erro).toBeFalsy();
  });

  test("Deve garantir permanecer no abrigo se 'Loco' tiver a sequencia de brinquedos fora da ordem e adotado sozinho por pessoa 1", () => {
    const brinquedosPessoa1 = ["BOLA", "RATO", "SKATE", "CAIXA"];
    const brinquedosPessoa2 = ["CAIXA", "NOVELO"];
    const animais = [new Animal("Mimi", "gato", ["BOLA", "LASER"]), new Animal("Loco", "jabuti", ["SKATE", "RATO"])];
    const resultado = makeAdocaoAnimais().executar(brinquedosPessoa1, brinquedosPessoa2, animais);
    expect(resultado.lista[0]).toBe("Loco - abrigo");
    expect(resultado.lista[1]).toBe("Mimi - abrigo");
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test("Deve garantir permanecer no abrigo se 'Loco' tiver a sequencia de brinquedos fora da ordem e adotado sozinho por pessoa 2", () => {
    const brinquedosPessoa1 = ["CAIXA", "NOVELO"];
    const brinquedosPessoa2 = ["BOLA", "RATO", "SKATE", "CAIXA"];
    const animais = [new Animal("Mimi", "gato", ["BOLA", "LASER"]), new Animal("Loco", "jabuti", ["SKATE", "RATO"])];
    const resultado = makeAdocaoAnimais().executar(brinquedosPessoa1, brinquedosPessoa2, animais);
    expect(resultado.lista[0]).toBe("Loco - abrigo");
    expect(resultado.lista[1]).toBe("Mimi - abrigo");
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test("Deve garantir que o animal 'Loco' encontre uma pessoa com sua sequencia de brinquedos fora da ordem e adotado com outro animal", () => {
    const brinquedosPessoa1 = ["BOLA", "RATO", "SKATE", "LASER", "CAIXA"];
    const brinquedosPessoa2 = ["CAIXA", "NOVELO"];
    const animais = [new Animal("Mimi", "gato", ["BOLA", "LASER"]), new Animal("Loco", "jabuti", ["SKATE", "RATO"])];
    const resultado = makeAdocaoAnimais().executar(brinquedosPessoa1, brinquedosPessoa2, animais);
    expect(resultado.lista[0]).toBe("Loco - pessoa 1");
    expect(resultado.lista[1]).toBe("Mimi - pessoa 1");
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });
});
