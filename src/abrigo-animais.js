import { AnimaisMock } from "./animais-mock";
import { ExtratorBrinquedos } from "./extrator-brinquedos";

class AbrigoAnimais {
  animaisDoAbrigo;

  constructor() {
    this.animaisDoAbrigo = AnimaisMock;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      ExtratorBrinquedos.extrair(brinquedosPessoa1);
      ExtratorBrinquedos.extrair(brinquedosPessoa2);
    } catch (error) {
      return { erro: error.message };
    }
  }
}

class ExtratorAnimais {
  static extrair(animaisString, animaisDoAbrigo) {
    if (!animaisString.trim()) {
      throw new Error("Animal inválido");
    }
    const listaAnimais = animaisString.split(",");
    const animaisUnicos = new Set();
    for (const animal of listaAnimais) {
      const eAnimalValido = animaisDoAbrigo.some((animalDoAbrigo) => animalDoAbrigo.nome === animal);
      if (!eAnimalValido) {
        throw new Error("Animal inválido");
      }
      if (animaisUnicos.has(animal)) {
        throw new Error("Animal inválido");
      }
      animaisUnicos.add(animal);
    }
  }
}

export { AbrigoAnimais as AbrigoAnimais, ExtratorAnimais };
