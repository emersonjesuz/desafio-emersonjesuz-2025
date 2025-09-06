import { AdocaoAnimais } from "./adocao-animais";
import { AnimaisMock } from "./animais-mock";
import { ExtratorAnimais } from "./extrator-animais";
import { ExtratorBrinquedos } from "./extrator-brinquedos";

class AbrigoAnimais {
  animaisDoAbrigo;
  adocaoAnimais;
  constructor() {
    this.animaisDoAbrigo = AnimaisMock;
    this.adocaoAnimais = new AdocaoAnimais();
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const listaBrinquedosPessoa1 = ExtratorBrinquedos.extrair(brinquedosPessoa1);
      const listaBrinquedosPessoa2 = ExtratorBrinquedos.extrair(brinquedosPessoa2);
      const animais = ExtratorAnimais.extrair(ordemAnimais, this.animaisDoAbrigo);
      return this.adocaoAnimais.executar(listaBrinquedosPessoa1, listaBrinquedosPessoa2, animais);
    } catch (error) {
      return { erro: error.message };
    }
  }
}

export { AbrigoAnimais as AbrigoAnimais };
