import { AnimalInvalidoErro } from "./erros";

export class ExtratorAnimais {
  static extrair(animaisString, animaisDoAbrigo) {
    if (!animaisString.trim()) {
      throw new AnimalInvalidoErro();
    }
    const listaAnimais = animaisString.split(",");
    if (listaAnimais.length <= 1) {
      throw new AnimalInvalidoErro();
    }
    const animaisUnicos = new Map();
    for (const animal of listaAnimais) {
      const temAnimal = animaisDoAbrigo.find((animalDoAbrigo) => animalDoAbrigo.nome === animal);
      if (!temAnimal) {
        throw new AnimalInvalidoErro();
      }
      if (animaisUnicos.get(animal)) {
        throw new AnimalInvalidoErro();
      }
      animaisUnicos.set(animal, temAnimal);
    }
    const animais = [];
    animaisUnicos.forEach((value) => animais.push(value));
    return animais;
  }
}
