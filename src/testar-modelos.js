const Usuario = require('./models/Usuario');
const Equipamento = require('./models/Equipamento');
const OrdemServico = require('./models/OrdemServico');

const usuario = new Usuario(1, 'João', 'joao@email.com', '123456');
const equipamento = new Equipamento(1, 'Notebook', 'Dell', 'Inspiron', 'DELL001');
const ordem = new OrdemServico(1, usuario.id, equipamento.id, 'Tela não liga');

console.log('USUARIO:', usuario);
console.log('EMAIL:', usuario.email);
console.log('EQUIPAMENTO:', equipamento);
console.log('NUMERO DE SERIE:', equipamento.numeroSerie);
console.log('ORDEM:', ordem);
console.log('STATUS:', ordem.status);

try {
    usuario.email = '';
} catch (erro) {
    console.log('VALIDACAO DE EMAIL:', erro.message);
}

try {
    ordem.status = 'PENDENTE';
} catch (erro) {
    console.log('VALIDACAO DE STATUS:', erro.message);
}
