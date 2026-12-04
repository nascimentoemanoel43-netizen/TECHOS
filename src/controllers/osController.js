const DatabaseSingleton = require('../config/DatabaseSingleton');
const OrdemServicoFactory = require('../factories/OrdemServicoFactory');

async function listar(req, res, next) {
  try {
    const [linhas] = await DatabaseSingleton.obterConexao().execute(
      `SELECT os.*, c.nome AS cliente_nome, e.numero_serie
       FROM ordens_servico os
       JOIN clientes c ON c.id = os.cliente_id
       LEFT JOIN equipamentos e ON e.id = os.equipamento_id
       ORDER BY os.criado_em DESC`
    );
    return res.status(200).json({ sucesso: true, dados: linhas, mensagem: 'Ordens listadas.' });
  } catch (erro) { return next(erro); }
}

async function buscarPorId(req, res, next) {
  try {
    const [linhas] = await DatabaseSingleton.obterConexao().execute(
      'SELECT * FROM ordens_servico WHERE id = ?', [Number(req.params.id)]
    );
    if (!linhas.length) return res.status(404).json({ sucesso: false, dados: null, mensagem: 'Ordem não encontrada.' });
    return res.status(200).json({ sucesso: true, dados: linhas[0], mensagem: 'Ordem encontrada.' });
  } catch (erro) { return next(erro); }
}

async function criar(req, res, next) {
  try {
    const dados = OrdemServicoFactory.criar(req.body);

    const [clientes] = await DatabaseSingleton.obterConexao().execute(
      'SELECT id FROM clientes WHERE id = ?', [dados.cliente_id]
    );
    if (!clientes.length) {
      return res.status(400).json({
        sucesso: false, dados: null, mensagem: 'O cliente selecionado não existe.'
      });
    }

    if (dados.equipamento_id !== null) {
      const [equipamentos] = await DatabaseSingleton.obterConexao().execute(
        'SELECT id FROM equipamentos WHERE id = ? AND cliente_id = ?',
        [dados.equipamento_id, dados.cliente_id]
      );
      if (!equipamentos.length) {
        return res.status(400).json({
          sucesso: false, dados: null,
          mensagem: 'O equipamento não existe ou não pertence ao cliente selecionado.'
        });
      }
    }

    const [resultado] = await DatabaseSingleton.obterConexao().execute(
      `INSERT INTO ordens_servico
       (cliente_id, equipamento_id, descricao, prioridade, status)
       VALUES (?, ?, ?, ?, ?)`,
      [dados.cliente_id, dados.equipamento_id, dados.descricao, dados.prioridade, dados.status]
    );
    return res.status(201).json({
      sucesso: true, dados: { id: resultado.insertId, ...dados }, mensagem: 'Ordem criada.'
    });
  } catch (erro) {
    if (erro instanceof TypeError || (erro instanceof Error && /cliente|equipamento|descrição|Prioridade/i.test(erro.message))) {
      return res.status(400).json({ sucesso: false, dados: null, mensagem: erro.message });
    }
    return next(erro);
  }
}

async function atualizar(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { descricao, prioridade, status } = req.body || {};
    const estados = ['ABERTA', 'EM_ANDAMENTO', 'CONCLUIDA', 'CANCELADA'];
    const prioridades = ['BAIXA', 'MEDIA', 'ALTA', 'CRITICA'];
    if (descricao !== undefined && String(descricao).trim().length < 5) {
      return res.status(400).json({ sucesso: false, dados: null, mensagem: 'Descrição muito curta.' });
    }
    if (prioridade !== undefined && !prioridades.includes(String(prioridade).toUpperCase())) {
      return res.status(400).json({ sucesso: false, dados: null, mensagem: 'Prioridade inválida.' });
    }
    if (status !== undefined && !estados.includes(String(status).toUpperCase())) {
      return res.status(400).json({ sucesso: false, dados: null, mensagem: 'Status inválido.' });
    }

    const [atual] = await DatabaseSingleton.obterConexao().execute(
      'SELECT id FROM ordens_servico WHERE id = ?', [id]
    );
    if (!atual.length) return res.status(404).json({ sucesso: false, dados: null, mensagem: 'Ordem não encontrada.' });

    await DatabaseSingleton.obterConexao().execute(
      `UPDATE ordens_servico
       SET descricao = COALESCE(?, descricao),
           prioridade = COALESCE(?, prioridade),
           status = COALESCE(?, status)
       WHERE id = ?`,
      [descricao?.trim() ?? null, prioridade?.toUpperCase() ?? null, status?.toUpperCase() ?? null, id]
    );
    return res.status(200).json({ sucesso: true, dados: { id }, mensagem: 'Ordem atualizada.' });
  } catch (erro) { return next(erro); }
}

async function remover(req, res, next) {
  try {
    const [resultado] = await DatabaseSingleton.obterConexao().execute(
      'DELETE FROM ordens_servico WHERE id = ?', [Number(req.params.id)]
    );
    if (!resultado.affectedRows) return res.status(404).json({ sucesso: false, dados: null, mensagem: 'Ordem não encontrada.' });
    return res.status(200).json({ sucesso: true, dados: null, mensagem: 'Ordem removida.' });
  } catch (erro) { return next(erro); }
}

module.exports = { listar, buscarPorId, criar, atualizar, remover };
