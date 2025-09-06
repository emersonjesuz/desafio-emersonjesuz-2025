export class AdocaoAnimais {
  animaisJaTratados = [];
  brinquedosDosGatos = [];
  contaAnimaisPessoa1 = 0;
  contaAnimaisPessoa2 = 0;
  pessoaDoAnimalLoco = "";

  executar(brinquedosPessoa1, brinquedosPessoa2, animais) {
    for (const animal of animais) {
      const vaiPessoa1 = animal.checarBrinquedoFavorito(brinquedosPessoa1);
      const vaiPessoa2 = animal.checarBrinquedoFavorito(brinquedosPessoa2);
      const ambosNaoPodem = !vaiPessoa1 && !vaiPessoa2;
      const ambosPodem = vaiPessoa1 && vaiPessoa2;

      if (!ambosNaoPodem && !ambosPodem) {
        if (!this.verificarAdocaoDeGatos(animal)) continue;

        if (animal.nome === "Loco") {
          this.pessoaDoAnimalLoco = vaiPessoa1 ? "pessoa 1" : "pessoa 2";
        }

        if (this.registrarAdocao(vaiPessoa1, animal)) continue;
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
    const contaAnimais = this.pessoaDoAnimalLoco === "pessoa 1" ? this.contaAnimaisPessoa1 : this.contaAnimaisPessoa2;
    if (contaAnimais <= 1) {
      this.animaisJaTratados = this.animaisJaTratados.map((animal) => {
        if (animal.nome === "Loco" && !animal.temBrinquedosSequencia) {
          return { ...animal, status: "abrigo" };
        }
        return animal;
      });
    }
  }
  registrarAdocao(pessoa1, animal) {
    const pessoa = pessoa1 ? "pessoa 1" : "pessoa 2";
    const aindaPodeAdotar = pessoa1 ? this.contaAnimaisPessoa1 < 3 : this.contaAnimaisPessoa2 < 3;
    if (aindaPodeAdotar) {
      this.animaisJaTratados.push({ status: pessoa, ...animal });
      pessoa1 ? this.contaAnimaisPessoa1++ : this.contaAnimaisPessoa2++;
      return true;
    }
    return false;
  }
}
