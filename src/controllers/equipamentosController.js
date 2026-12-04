const DatabaseSingleton = require('../config/DatabaseSingleton');

async function listar(req, res, next) {
  try {
    const clienteId = req.query.cliente_id
      ? Number(req.query.cliente_id)
      : null;

    let sql = `
      SELECT e.*, c.nome AS cliente_nome
      FROM equipamentos e
      INNER JOIN clientes c ON c.id = e.cliente_id
    `;

    const parametros = [];

    if (clienteId) {
      sql += ' WHERE e.cliente_id = ?';
      parametros.push(clienteId);
    }

    sql += ' ORDER BY e.criado_em DESC';

    const [equipamentos] = await DatabaseSingleton.obterConexao().execute(
      sql,
      parametros
    );

    return res.json({
      sucesso: true,
      dados: equipamentos,
      mensagem: 'Equipamentos listados.'
    });
  } catch (erro) {
    return next(erro);
  }
}

async function criar(req, res, next) {
  try {
    const {
      cliente_id,
      tipo,
      marca,
      modelo,
      numero_serie
    } = req.body || {};

    const clienteId = Number(cliente_id);
    const tipoLimpo = String(tipo || '').trim();
    const serieLimpa = String(numero_serie || '').trim();

    if (!Number.isInteger(clienteId) || clienteId < 1) {
      return res.status(400).json({
        sucesso: false,
        dados: null,
        mensagem: 'Selecione um cliente válido.'
      });
    }

    if (!tipoLimpo || !serieLimpa) {
      return res.status(400).json({
        sucesso: false,
        dados: null,
        mensagem: 'Informe o tipo e o número de série do equipamento.'
      });
    }

    const [clientes] = await DatabaseSingleton.obterConexao().execute(
      'SELECT id FROM clientes WHERE id = ?',
      [clienteId]
    );

    if (!clientes.length) {
      return res.status(400).json({
        sucesso: false,
        dados: null,
        mensagem: 'O cliente selecionado não existe.'
      });
    }

    const [resultado] = await DatabaseSingleton.obterConexao().execute(
      `INSERT INTO equipamentos
       (cliente_id, tipo, marca, modelo, numero_serie)
       VALUES (?, ?, ?, ?, ?)`,
      [
        clienteId,
        tipoLimpo,
        String(marca || '').trim() || null,
        String(modelo || '').trim() || null,
        serieLimpa
      ]
    );

    return res.status(201).json({
      sucesso: true,
      dados: {
        id: resultado.insertId,
        cliente_id: clienteId,
        tipo: tipoLimpo,
        marca: String(marca || '').trim() || null,
        modelo: String(modelo || '').trim() || null,
        numero_serie: serieLimpa
      },
      mensagem: 'Equipamento cadastrado com sucesso.'
    });
  } catch (erro) {
    if (erro.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        sucesso: false,
        dados: null,
        mensagem: 'Já existe um equipamento com esse número de série.'
      });
    }

    return next(erro);
  }
}

module.exports = { listar, criar };