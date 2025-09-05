export class ExtratorAnimais {
  static extrair(animaisString, animaisDoAbrigo) {
    if (!animaisString.trim()) {
      throw new Error("Animal inválido");
    }
    const listaAnimais = animaisString.split(",");
    if (listaAnimais.length <= 1) {
      throw new Error("Animal inválido");
    }

    const animaisUnicos = new Set();
    for (const animal of listaAnimais) {
      const eAnimalValido = animaisDoAbrigo.some((animalDoAbrigo) => animalDoAbrigo.nome === animal);
      if (!eAnimalValido) {
        throw new Error("Animal inválido");
      }
      if (animaisUnicos.has(animal)) {
        throw new Error("Animal inválido");
      }
      animaisUnicos.add(animal);
    }
    return listaAnimais;
  }
}
