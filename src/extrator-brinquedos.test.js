import { ExtratorBrinquedos } from "./abrigo-animais";

describe("Extrator de animais", () => {
  test("Deve rejeitar brinquedoString invalido", () => {
    const brinquedoString = "";
    expect(() => ExtratorBrinquedos.extrair(brinquedoString)).toThrow("Brinquedo inválido");
  });
});
