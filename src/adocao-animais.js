export class AdocaoAnimais {
  animaisJaTratados = [];
  brinquedosDosGatos = [];

  executar(brinquedosPessoa1, brinquedosPessoa2, animais) {
    let countAnimaisPessoa1 = 0;
    let countAnimaisPessoa2 = 0;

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

      if (!this.verificarAdocaoDeGatos(animal)) continue;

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

    if (pessoaDoAnimalLoco === "pessoa 1" && countAnimaisPessoa1 <= 1) {
      this.animaisJaTratados = this.animaisJaTratados.map((animal) => {
        if (animal.nome === "Loco" && !animal.temBrinquedosSequencia) {
          return { ...animal, status: "abrigo" };
        }
        return animal;
      });
    }
    if (pessoaDoAnimalLoco === "pessoa 2" && countAnimaisPessoa2 <= 1) {
      this.animaisJaTratados = this.animaisJaTratados.map((animal) => {
        if (animal.nome === "Loco" && !animal.temBrinquedosSequencia) {
          return { ...animal, status: "abrigo" };
        }
        return animal;
      });
    }

    this.animaisJaTratados = this.animaisJaTratados.sort((a, b) => a.nome.localeCompare(b.nome));
    return { lista: this.animaisJaTratados.map((animal) => `${animal.nome} - ${animal.status}`) };
  }

  verificarAdocaoDeGatos(animal) {
    if (animal.especie === "gato") {
      const existeBrinquedo = this.brinquedosDosGatos.some((brinquedo) => animal.brinquedos.includes(brinquedo));
      if (existeBrinquedo) {
        this.animaisJaTratados.push({ status: "abrigo", ...animal });
        return false;
      }
      this.brinquedosDosGatos.push(...animal.brinquedos);
    }
    return true;
  }
}
