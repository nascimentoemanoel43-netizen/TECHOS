class Usuario {
    #email;
    #senha;

    constructor(id, nome, email, senha) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.#senha = senha;
    }

    get email() {
        return this.#email;
    }

    set email(valor) {
        if (!valor || valor.trim() === '') {
            throw new Error('O e-mail não pode ser vazio.');
        }
        this.#email = valor;
    }
}

module.exports = Usuario;
