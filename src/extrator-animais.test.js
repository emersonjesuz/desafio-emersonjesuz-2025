import { ExtratorAnimais } from "./abrigo-animais";
import { AnimaisMock } from "./animais-mock";

const animaisMock = [...AnimaisMock];

describe("Extrator de animais", () => {
  test("Deve rejeitar se animaisString for invalido", () => {
    const animaisString = "";
    expect(() => ExtratorAnimais.extrair(animaisString, animaisMock)).toThrow("Animal inválido");
  });

  test("Deve rejeitar se animal for invalido", () => {
    const animaisString = "kaka,Mimi";
    expect(() => ExtratorAnimais.extrair(animaisString, animaisMock)).toThrow("Animal inválido");
  });
});
