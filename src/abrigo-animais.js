import { AnimaisMock } from "./animais-mock";
import { ExtratorAnimais } from "./extrator-animais";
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

export { AbrigoAnimais as AbrigoAnimais };
