export class AdocaoAnimais {
  animaisDoAbrigo;

  constructor(animaisDoAbrigo) {
    this.animaisDoAbrigo = animaisDoAbrigo;
  }
  executar(brinquedosPessoa1, brinquedosPessoa2, animais) {
    const situacoesAnimais = [];
    for (const animal of animais) {
      const vaiPessoa1 = animal.checarBrinquedoFavorito(brinquedosPessoa1);
      const vaiPessoa2 = animal.checarBrinquedoFavorito(brinquedosPessoa2);
      const ambosNaoPodem = !vaiPessoa1 && !vaiPessoa2;
      const ambosPodem = vaiPessoa1 && vaiPessoa2;
      if (ambosNaoPodem || ambosPodem) {
        situacoesAnimais.push({ temPessoa: false, pessoa: "0", ...animal });
        continue;
      }
      if (vaiPessoa1) situacoesAnimais.push({ temPessoa: true, pessoa: "1", ...animal });

      if (vaiPessoa2) situacoesAnimais.push({ temPessoa: true, pessoa: "2", ...animal });
    }

    const lista = situacoesAnimais.map((animal) => {
      if (!animal.temPessoa) return `${animal.nome} - abrigo`;

      return `${animal.nome} - pessoa ${animal.pessoa}`;
    });
    return { lista };
  }
}
