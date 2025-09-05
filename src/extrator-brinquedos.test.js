import { ExtratorBrinquedos } from "./extrator-brinquedos";

describe("Extrator de animais", () => {
  test("Deve rejeitar brinquedoString invalido", () => {
    const brinquedoString = "";
    expect(() => ExtratorBrinquedos.extrair(brinquedoString)).toThrow("Brinquedo inválido");
  });

  test("Deve rejeitar se o brinquedo for invalido", () => {
    const brinquedoString = "RATO,PIÃO";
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

  test("Deve retornar brinquedos validos", () => {
    const brinquedoString = "BOLA,RATO,LASER";
    const resposta = ExtratorBrinquedos.extrair(brinquedoString);
    expect(resposta.length).toBe(3);
    expect(resposta[0]).toBe("BOLA");
    expect(resposta[1]).toBe("RATO");
    expect(resposta[2]).toBe("LASER");
    expect(() => resposta).not.toThrow();
  });
});
