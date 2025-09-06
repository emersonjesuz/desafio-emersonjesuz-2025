export class AdocaoAnimais {
  animaisJaTratados = [];
  animaisDoAbrigo;

  constructor(animaisDoAbrigo) {
    this.animaisDoAbrigo = animaisDoAbrigo;
  }
  executar(brinquedosPessoa1, brinquedosPessoa2, animais) {
    let countAnimaisPessoa1 = 0;
    let countAnimaisPessoa2 = 0;
    const brinquedosDosGatos = [];
    let pessoaDoAnimalLoco = "";
    for (const animal of animais) {
      const vaiPessoa1 = animal.checarBrinquedoFavorito(brinquedosPessoa1);
      const vaiPessoa2 = animal.checarBrinquedoFavorito(brinquedosPessoa2);
      const ambosNaoPodem = !vaiPessoa1 && !vaiPessoa2;
      const ambosPodem = vaiPessoa1 && vaiPessoa2;

      if (ambosNaoPodem || ambosPodem) {
        this.animaisJaTratados.push({ status: "abrigo", ...animal });
        continue;
      }

      if (animal.especie === "gato") {
        const existeBrinquedo = brinquedosDosGatos.some((brinquedo) => animal.brinquedos.includes(brinquedo));
        if (existeBrinquedo) {
          this.animaisJaTratados.push({ status: "abrigo", ...animal });
          continue;
        }
        brinquedosDosGatos.push(...animal.brinquedos);
      }

      if (animal.nome === "Loco") {
        pessoaDoAnimalLoco = vaiPessoa1 ? "pessoa 1" : "pessoa 2";
      }

      if (vaiPessoa1 && countAnimaisPessoa1 < 3) {
        this.animaisJaTratados.push({ status: "pessoa 1", ...animal });
        countAnimaisPessoa1++;
        continue;
      }
      if (vaiPessoa2 && countAnimaisPessoa2 < 3) {
        this.animaisJaTratados.push({ status: "pessoa 2", ...animal });
        continue;
      }
      this.animaisJaTratados.push({ status: "abrigo", ...animal });
    }

    if (pessoaDoAnimalLoco === "pessoa 1") {
      if (countAnimaisPessoa1 <= 1) {
        this.animaisJaTratados = this.animaisJaTratados.map((animal) => {
          if (animal.nome === "Loco" && !animal.temBrinquedosSequencia) {
            return { ...animal, status: "abrigo" };
          }
          return animal;
        });
      }
    }

    return { lista: this.animaisJaTratados.map((animal) => `${animal.nome} - ${animal.status}`) };
  }
}
