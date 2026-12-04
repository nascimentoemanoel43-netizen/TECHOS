require('dotenv').config();

const app = require('./app');
const DatabaseSingleton = require('./config/DatabaseSingleton');

const porta = Number(process.env.PORT || process.env.APP_PORT || 3000);

const servidor = app.listen(porta, () => {
  console.log(`TechOS executando em http://localhost:${porta}`);
});

async function encerrar() {
  servidor.close(async () => {
    try {
      await DatabaseSingleton.encerrar();
    } catch (erro) {
      console.error('Erro ao encerrar o banco:', erro);
    } finally {
      process.exit(0);
    }
  });
}

process.on('SIGINT', encerrar);
process.on('SIGTERM', encerrar);
