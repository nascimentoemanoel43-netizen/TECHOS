class OrdemServico {
    constructor(id, clienteId, equipamentoId, descricaoDefeito) {
        this.id = id;
        this.clienteId = clienteId;
        this.equipamentoId = equipamentoId;
        this.descricaoDefeito = descricaoDefeito;
        this.status = 'ABERTA';
        this.dataAbertura = new Date();
    }
}

module.exports = OrdemServico;
