const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const osRoutes = require('./routes/osRoutes');
const clientesRoutes = require('./routes/clientesRoutes');
const equipamentosRoutes = require('./routes/equipamentosRoutes');

const app = express();
const viewsPath = path.join(__dirname, 'views');

// Configurações
const origensPermitidas = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map(origem => origem.trim())
  .filter(Boolean);
app.use(cors({
  origin: origensPermitidas.length ? origensPermitidas : true
}));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false }));

// Arquivos CSS e JavaScript
app.use('/techos/css', express.static(path.join(viewsPath, 'css')));
app.use('/techos/js', express.static(path.join(viewsPath, 'js')));

// Página inicial
app.get('/', (req, res) => {
  res.redirect('/techos/');
});

// Login
app.get(
  ['/techos', '/techos/', '/techos/login', '/techos/login.html'],
  (req, res) => {
    res.sendFile(path.join(viewsPath, 'login.html'));
  }
);

// Painel
app.get(['/techos/dashboard', '/techos/dashboard.html'], (req, res) => {
  res.sendFile(path.join(viewsPath, 'dashboard.html'));
});

// Nova ordem de serviço
app.get(['/techos/nova-os', '/techos/nova-os.html'], (req, res) => {
  res.sendFile(path.join(viewsPath, 'nova-os.html'));
});

// Páginas de cadastro
app.get(['/techos/clientes', '/techos/clientes.html'], (req, res) => {
  res.sendFile(path.join(viewsPath, 'clientes.html'));
});
app.get(['/techos/equipamentos', '/techos/equipamentos.html'], (req, res) => {
  res.sendFile(path.join(viewsPath, 'equipamentos.html'));
});

// API de teste (mantém os dois caminhos para compatibilidade)
app.get(['/api/health', '/techos/api/health'], (req, res) => {
  res.status(200).json({
    sucesso: true,
    dados: {
      status: 'online'
    },
    mensagem: 'TechOS API disponível.'
  });
});

// Rotas da API
app.use('/techos/api', authRoutes);
app.use('/techos/api/os', osRoutes);
app.use('/techos/api/clientes', clientesRoutes);
app.use('/techos/api/equipamentos', equipamentosRoutes);

// Rota não encontrada
app.use((req, res) => {
  res.status(404).json({
    sucesso: false,
    dados: null,
    mensagem: 'Rota não encontrada.'
  });
});

// Tratamento de erros
app.use((erro, req, res, next) => {
  console.error(erro);

  if (res.headersSent) {
    return next(erro);
  }

  res.status(500).json({
    sucesso: false,
    dados: null,
    mensagem: process.env.NODE_ENV === 'production'
      ? 'Erro interno do servidor.'
      : erro.message
  });
});

module.exports = app;
