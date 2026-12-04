const DatabaseSingleton = require('../config/DatabaseSingleton');

async function listar(req, res, next) {
  try {
    const [clientes] = await DatabaseSingleton.obterConexao().execute(
      'SELECT id, nome, email, telefone, criado_em FROM clientes ORDER BY nome'
    );

    return res.json({
      sucesso: true,
      dados: clientes,
      mensagem: 'Clientes listados.'
    });
  } catch (erro) {
    return next(erro);
  }
}

async function criar(req, res, next) {
  try {
    const { nome, email, telefone } = req.body || {};
    const nomeLimpo = String(nome || '').trim();

    if (nomeLimpo.length < 2) {
      return res.status(400).json({
        sucesso: false,
        dados: null,
        mensagem: 'Informe um nome válido para o cliente.'
      });
    }

    const [resultado] = await DatabaseSingleton.obterConexao().execute(
      'INSERT INTO clientes (nome, email, telefone) VALUES (?, ?, ?)',
      [
        nomeLimpo,
        String(email || '').trim() || null,
        String(telefone || '').trim() || null
      ]
    );

    return res.status(201).json({
      sucesso: true,
      dados: {
        id: resultado.insertId,
        nome: nomeLimpo,
        email: String(email || '').trim() || null,
        telefone: String(telefone || '').trim() || null
      },
      mensagem: 'Cliente cadastrado com sucesso.'
    });
  } catch (erro) {
    return next(erro);
  }
}

module.exports = { listar, criar };