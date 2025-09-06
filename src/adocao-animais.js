export class AdocaoAnimais {
  animaisJaTratados = [];
  brinquedosDosGatos = [];
  countAnimaisPessoa1 = 0;
  countAnimaisPessoa2 = 0;

  pessoaDoAnimalLoco = "";

  executar(brinquedosPessoa1, brinquedosPessoa2, animais) {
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
        this.pessoaDoAnimalLoco = vaiPessoa1 ? "pessoa 1" : "pessoa 2";
      }

      if (vaiPessoa1 && this.countAnimaisPessoa1 < 3) {
        this.animaisJaTratados.push({ status: "pessoa 1", ...animal });
        this.countAnimaisPessoa1++;
        continue;
      }
      if (vaiPessoa2 && this.countAnimaisPessoa2 < 3) {
        this.animaisJaTratados.push({ status: "pessoa 2", ...animal });
        this.countAnimaisPessoa2++;
        continue;
      }
      this.animaisJaTratados.push({ status: "abrigo", ...animal });
    }

    this.verificarAdocaoDoLoco();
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

  verificarAdocaoDoLoco() {
    if (this.pessoaDoAnimalLoco === "pessoa 1" && this.countAnimaisPessoa1 <= 1) {
      this.animaisJaTratados = this.animaisJaTratados.map((animal) => {
        if (animal.nome === "Loco" && !animal.temBrinquedosSequencia) {
          return { ...animal, status: "abrigo" };
        }
        return animal;
      });
    }
    if (this.pessoaDoAnimalLoco === "pessoa 2" && this.countAnimaisPessoa2 <= 1) {
      this.animaisJaTratados = this.animaisJaTratados.map((animal) => {
        if (animal.nome === "Loco" && !animal.temBrinquedosSequencia) {
          return { ...animal, status: "abrigo" };
        }
        return animal;
      });
    }
  }
}
