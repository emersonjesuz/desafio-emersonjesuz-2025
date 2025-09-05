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
    const resultado = ExtratorBrinquedos.extrair(brinquedoString);
    expect(resultado.length).toBe(3);
    expect(resultado[0]).toBe("BOLA");
    expect(resultado[1]).toBe("RATO");
    expect(resultado[2]).toBe("LASER");
    expect(() => resultado).not.toThrow();
  });
});
