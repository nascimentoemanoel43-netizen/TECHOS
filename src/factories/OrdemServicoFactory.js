class OrdemServicoFactory {
  static criar(dados) {
    if (!dados || typeof dados !== 'object') {
      throw new TypeError('Os dados da ordem de serviço são obrigatórios.');
    }

    const clienteId = Number(dados.cliente_id);
    const equipamentoId = dados.equipamento_id === null || dados.equipamento_id === ''
      || dados.equipamento_id === undefined ? null : Number(dados.equipamento_id);
    const descricao = String(dados.descricao || '').trim();
    const prioridade = String(dados.prioridade || 'MEDIA').toUpperCase();
    const prioridades = ['BAIXA', 'MEDIA', 'ALTA', 'CRITICA'];

    if (!Number.isInteger(clienteId) || clienteId < 1) {
      throw new Error('Selecione um cliente válido.');
    }
    if (equipamentoId !== null && (!Number.isInteger(equipamentoId) || equipamentoId < 1)) {
      throw new Error('Selecione um equipamento válido.');
    }
    if (descricao.length < 5) {
      throw new Error('A descrição deve possuir pelo menos 5 caracteres.');
    }
    if (!prioridades.includes(prioridade)) {
      throw new Error('Prioridade inválida.');
    }

    return Object.freeze({
      cliente_id: clienteId,
      equipamento_id: equipamentoId,
      descricao,
      prioridade,
      status: 'ABERTA',
      criado_em: new Date()
    });
  }
}
module.exports = OrdemServicoFactory;
