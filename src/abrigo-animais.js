import { AnimaisMock } from "./animais-mock";

class AbrigoAnimais {
  animaisDoAbrigo;

  constructor(){
    this.animaisDoAbrigo = AnimaisMock
  }
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
  }
}

 class ExtratorBrinquedos {
  static extrair (brinquedosString){
    if(!brinquedosString) throw new Error("Brinquedo inválido")
  }
}

export { AbrigoAnimais as AbrigoAnimais, ExtratorBrinquedos };


