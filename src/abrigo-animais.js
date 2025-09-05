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

export { AbrigoAnimais as AbrigoAnimais };
