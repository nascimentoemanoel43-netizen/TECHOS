const Usuario = require('./Usuario');

class Atendente extends Usuario {
  constructor(id, nome, email, senha, setor = 'Atendimento') {
    super(id, nome, email, senha);
    this.setor = setor;
  }

  obterPermissoes() {
    return ['OS_VISUALIZAR', 'OS_CRIAR', 'CLIENTE_VISUALIZAR'];
  }
}
module.exports = Atendente;
