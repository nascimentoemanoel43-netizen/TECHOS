class OrdemServico {
    #status;
    static STATUS_VALIDOS = ['ABERTA', 'EM_ANDAMENTO', 'CONCLUIDA', 'CANCELADA'];

    constructor(id, clienteId, equipamentoId, descricaoDefeito) {
        this.id = id;
        this.clienteId = clienteId;
        this.equipamentoId = equipamentoId;
        this.descricaoDefeito = descricaoDefeito;
        this.status = 'ABERTA';
        this.dataAbertura = new Date();
    }

    get status() {
        return this.#status;
    }

    set status(valor) {
        if (!OrdemServico.STATUS_VALIDOS.includes(valor)) {
            throw new Error('Status inválido.');
        }
        this.#status = valor;
    }
}

module.exports = OrdemServico;
