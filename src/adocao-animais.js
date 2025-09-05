export class AdocaoAnimais {
  animaisDoAbrigo;

  constructor(animaisDoAbrigo) {
    this.animaisDoAbrigo = animaisDoAbrigo;
  }
  executar(brinquedosPessoa1, brinquedosPessoa2, animais) {
    const lista = [];
    for (const animal of animais) {
      const vaiPessoa1 = animal.checarBrinquedoFavorito(brinquedosPessoa1);
      const vaiPessoa2 = animal.checarBrinquedoFavorito(brinquedosPessoa2);

      if (vaiPessoa1 || vaiPessoa2) {
        if (vaiPessoa1) lista.push(`${animal.nome} - pessoa 1`);
        if (vaiPessoa2) lista.push(`${animal.nome} - pessoa 2`);
      } else {
        lista.push(`${animal.nome} - abrigo`);
      }
    }
    return { lista };
  }
}
