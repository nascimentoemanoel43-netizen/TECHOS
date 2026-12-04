const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
  const cabecalho = req.headers.authorization || '';
  const [tipo, token] = cabecalho.split(' ');

  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({
      sucesso: false, dados: null, mensagem: 'Token de autenticação não informado.'
    });
  }

  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({
      sucesso: false, dados: null, mensagem: 'Token inválido ou expirado.'
    });
  }
}

module.exports = authMiddleware;
