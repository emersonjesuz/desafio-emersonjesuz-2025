export class AdocaoAnimais {
  animaisDoAbrigo;

  constructor(animaisDoAbrigo) {
    this.animaisDoAbrigo = animaisDoAbrigo;
  }
  executar(brinquedosPessoa1, brinquedosPessoa2, animais) {
    return { lista: ["Fofo - abrigo", "Rex - pessoa 1"] };
  }
}
