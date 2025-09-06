export class AdocaoAnimais {
  animaisDoAbrigo;

  constructor(animaisDoAbrigo) {
    this.animaisDoAbrigo = animaisDoAbrigo;
  }
  executar(brinquedosPessoa1, brinquedosPessoa2, animais) {
    const animaisJaTratados = [];
    let countAnimaisPessoa1 = 0;
    let countAnimaisPessoa2 = 0;
    const brinquedosDosGatos = [];
    for (const animal of animais) {
      const vaiPessoa1 = animal.checarBrinquedoFavorito(brinquedosPessoa1);
      const vaiPessoa2 = animal.checarBrinquedoFavorito(brinquedosPessoa2);
      const ambosNaoPodem = !vaiPessoa1 && !vaiPessoa2;
      const ambosPodem = vaiPessoa1 && vaiPessoa2;

      if (ambosNaoPodem || ambosPodem) {
        animaisJaTratados.push({ status: "abrigo", ...animal });
        continue;
      }

      if (animal.especie === "gato") {
        const existeBrinquedo = brinquedosDosGatos.some((brinquedo) => animal.brinquedos.includes(brinquedo));
        if (existeBrinquedo) {
          animaisJaTratados.push({ status: "abrigo", ...animal });
          continue;
        }
        brinquedosDosGatos.push(...animal.brinquedos);
      }

      if (vaiPessoa1 && countAnimaisPessoa1 < 3) {
        animaisJaTratados.push({ status: "pessoa 1", ...animal });
        countAnimaisPessoa1++;
        continue;
      }
      if (vaiPessoa2 && countAnimaisPessoa2 < 3) {
        animaisJaTratados.push({ status: "pessoa 2", ...animal });
        continue;
      }
      animaisJaTratados.push({ status: "abrigo", ...animal });
    }
    console.log(brinquedosDosGatos);
    return { lista: animaisJaTratados.map((animal) => `${animal.nome} - ${animal.status}`) };
  }
}
