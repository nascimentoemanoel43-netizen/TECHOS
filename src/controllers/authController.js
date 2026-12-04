const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const DatabaseSingleton = require('../config/DatabaseSingleton');

async function login(req, res, next) {
  try {
    const { email, senha } = req.body || {};
    if (!email || !senha) {
      return res.status(400).json({ sucesso: false, dados: null, mensagem: 'Informe e-mail e senha.' });
    }

    const [usuarios] = await DatabaseSingleton.obterConexao().execute(
      'SELECT id, nome, email, senha_hash, perfil FROM usuarios WHERE email = ? LIMIT 1',
      [String(email).trim().toLowerCase()]
    );

    if (!usuarios.length || !(await bcrypt.compare(String(senha), usuarios[0].senha_hash))) {
      return res.status(401).json({ sucesso: false, dados: null, mensagem: 'Credenciais inválidas.' });
    }

    const usuario = usuarios[0];
    const token = jwt.sign(
      { id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '2h' }
    );

    return res.status(200).json({
      sucesso: true,
      dados: { token, usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil } },
      mensagem: 'Login realizado com sucesso.'
    });
  } catch (erro) {
    return next(erro);
  }
}

module.exports = { login };
