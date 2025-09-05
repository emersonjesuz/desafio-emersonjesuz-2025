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
      ExtratorAnimais.extrair(ordemAnimais, this.animaisDoAbrigo);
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
    if (listaAnimais.length <= 1) {
      throw new Error("Animal inválido");
    }
    console.log(listaAnimais);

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
    return listaAnimais;
  }
}

export { AbrigoAnimais as AbrigoAnimais, ExtratorAnimais };
