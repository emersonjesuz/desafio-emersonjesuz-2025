export class AdocaoAnimais {
  animaisDoAbrigo;

  constructor(animaisDoAbrigo) {
    this.animaisDoAbrigo = animaisDoAbrigo;
  }
  executar(brinquedosPessoa1, brinquedosPessoa2, animais) {
    const animaisJaTratados = [];
    let countAnimaisPessoa1 = 0;
    let countAnimaisPessoa2 = 0;
    for (const animal of animais) {
      const vaiPessoa1 = animal.checarBrinquedoFavorito(brinquedosPessoa1);
      const vaiPessoa2 = animal.checarBrinquedoFavorito(brinquedosPessoa2);
      const ambosNaoPodem = !vaiPessoa1 && !vaiPessoa2;
      const ambosPodem = vaiPessoa1 && vaiPessoa2;
      if (ambosNaoPodem || ambosPodem) {
        animaisJaTratados.push({ temPessoa: false, pessoa: "0", ...animal });
        continue;
      }
      if (vaiPessoa1 && countAnimaisPessoa1 < 3) {
        animaisJaTratados.push({ temPessoa: true, pessoa: "1", ...animal });
        countAnimaisPessoa1++;
        continue;
      }
      if (vaiPessoa2 && countAnimaisPessoa2 < 3) {
        animaisJaTratados.push({ temPessoa: true, pessoa: "2", ...animal });
        continue;
      }
      animaisJaTratados.push({ temPessoa: false, pessoa: "0", ...animal });
    }

    const lista = animaisJaTratados.map((animal) => {
      if (!animal.temPessoa) return `${animal.nome} - abrigo`;
      return `${animal.nome} - pessoa ${animal.pessoa}`;
    });
    return { lista };
  }
}
