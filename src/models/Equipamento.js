class Equipamento {
    #numeroSerie;

    constructor(id, nome, marca, modelo, numeroSerie) {
        this.id = id;
        this.nome = nome;
        this.marca = marca;
        this.modelo = modelo;
        this.#numeroSerie = numeroSerie;
    }

    get numeroSerie() {
        return this.#numeroSerie;
    }
}

module.exports = Equipamento;
