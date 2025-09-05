import { ExtratorAnimais } from "./extrator-animais";
import { AnimaisMock } from "./animais-mock";

const animaisMock = [...AnimaisMock];

describe("Extrator de animais", () => {
  test("Deve rejeitar se animaisString for invalido", () => {
    const animaisString = "";
    expect(() => ExtratorAnimais.extrair(animaisString, animaisMock)).toThrow("Animal inválido");
  });

  test("Deve rejeitar se lista de animal for incompleta", () => {
    const animaisString = "Mimi";
    expect(() => ExtratorAnimais.extrair(animaisString, animaisMock)).toThrow("Animal inválido");
  });

  test("Deve rejeitar se animal for invalido", () => {
    const animaisString = "kaka,Mimi";
    expect(() => ExtratorAnimais.extrair(animaisString, animaisMock)).toThrow("Animal inválido");
  });

  test("Deve rejeitar se animal for duplicado", () => {
    const animaisString = "Mimi,Mimi";
    expect(() => ExtratorAnimais.extrair(animaisString, animaisMock)).toThrow("Animal inválido");
  });

  test("Deve retornar uma lista de animais validos", () => {
    const animaisString = "Mimi,Fofo,Rex,Bola";
    const resultado = ExtratorAnimais.extrair(animaisString, animaisMock);
    expect(resultado.length).toBe(4);
    expect(resultado[0]).toHaveProperty("nome", "Mimi");
    expect(resultado[1]).toHaveProperty("nome", "Fofo");
    expect(resultado[2]).toHaveProperty("nome", "Rex");
    expect(resultado[3]).toHaveProperty("nome", "Bola");
  });
});
