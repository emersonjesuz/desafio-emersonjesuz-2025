import { ExtratorBrinquedos } from "./abrigo-animais";

describe("Extrator de animais", () => {
  test("Deve rejeitar brinquedoString invalido", () => {
    const brinquedoString = "";
    expect(() => ExtratorBrinquedos.extrair(brinquedoString)).toThrow("Brinquedo inválido");
  });

  test("Deve rejeitar se o brinquedo for invalido", () => {
    const brinquedoString = "RATO,Pião";
    expect(() => ExtratorBrinquedos.extrair(brinquedoString)).toThrow("Brinquedo inválido");
  });

  test("Deve rejeitar se o lista de brinquedos for incompleta", () => {
    const brinquedoString = "RATO";
    expect(() => ExtratorBrinquedos.extrair(brinquedoString)).toThrow("Brinquedo inválido");
  });

  test("Deve rejeitar brinquedos duplicados", () => {
    const brinquedoString = "BOLA,BOLA";
    expect(() => ExtratorBrinquedos.extrair(brinquedoString)).toThrow("Brinquedo inválido");
  });
});
