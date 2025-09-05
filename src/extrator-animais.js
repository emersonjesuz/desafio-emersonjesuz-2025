export class ExtratorAnimais {
  static extrair(animaisString, animaisDoAbrigo) {
    if (!animaisString.trim()) {
      throw new Error("Animal inválido");
    }
    const listaAnimais = animaisString.split(",");
    if (listaAnimais.length <= 1) {
      throw new Error("Animal inválido");
    }

    const animaisUnicos = new Map();
    for (const animal of listaAnimais) {
      const temAnimal = animaisDoAbrigo.find((animalDoAbrigo) => animalDoAbrigo.nome === animal);
      if (!temAnimal) {
        throw new Error("Animal inválido");
      }
      if (animaisUnicos.get(animal)) {
        throw new Error("Animal inválido");
      }
      animaisUnicos.set(animal, temAnimal);
    }
    const animais = [];
    animaisUnicos.forEach((value) => animais.push(value));
    return animais;
  }
}
