const Usuario = require('./Usuario');

class Tecnico extends Usuario {
  constructor(id, nome, email, senha, especialidade = 'Geral') {
    super(id, nome, email, senha);
    this.especialidade = especialidade;
  }

  obterPermissoes() {
    return ['OS_VISUALIZAR', 'OS_ATUALIZAR', 'OS_CONCLUIR'];
  }

  calcularPrazoSla(prioridade) {
    const horas = { BAIXA: 72, MEDIA: 48, ALTA: 24, CRITICA: 4 };
    return horas[String(prioridade || 'MEDIA').toUpperCase()] ?? 48;
  }
}
module.exports = Tecnico;
