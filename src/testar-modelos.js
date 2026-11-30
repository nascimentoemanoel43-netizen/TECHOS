const Usuario = require('./models/Usuario');
const Equipamento = require('./models/Equipamento');
const OrdemServico = require('./models/OrdemServico');

const usuario = new Usuario(1, 'João', 'joao@email.com', '123456');
const equipamento = new Equipamento(1, 'Notebook', 'Dell', 'Inspiron', 'DELL001');
const ordem = new OrdemServico(1, usuario.id, equipamento.id, 'Tela não liga');

console.log(usuario);
console.log(equipamento);
console.log(ordem);
