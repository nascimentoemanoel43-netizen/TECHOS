const test = require('node:test');
const assert = require('node:assert/strict');
const OrdemServicoFactory = require('../src/factories/OrdemServicoFactory');
const Usuario = require('../src/models/Usuario');
const Tecnico = require('../src/models/Tecnico');
const Atendente = require('../src/models/Atendente');

test('Factory cria OS com status inicial ABERTA', () => {
  const os = OrdemServicoFactory.criar({
    cliente_id: 1, descricao: 'Equipamento não liga', prioridade: 'alta'
  });
  assert.equal(os.status, 'ABERTA');
  assert.equal(os.prioridade, 'ALTA');
  assert.equal(os.equipamento_id, null);
});

test('Factory rejeita descrição curta', () => {
  assert.throws(() => OrdemServicoFactory.criar({
    cliente_id: 1, descricao: 'ruim'
  }), /pelo menos 5/);
});

test('Factory rejeita prioridade inválida', () => {
  assert.throws(() => OrdemServicoFactory.criar({
    cliente_id: 1, descricao: 'Equipamento com defeito', prioridade: 'URGENTE'
  }), /Prioridade inválida/);
});

test('Factory rejeita cliente inválido', () => {
  assert.throws(() => OrdemServicoFactory.criar({
    cliente_id: 0, descricao: 'Equipamento com defeito'
  }), /cliente válido/);
});

test('Tecnico e Atendente herdam de Usuario e têm permissões distintas', () => {
  const tecnico = new Tecnico(1, 'Técnico', 'tecnico@techos.test', 'senha');
  const atendente = new Atendente(2, 'Atendente', 'atendente@techos.test', 'senha');
  assert.ok(tecnico instanceof Usuario);
  assert.ok(atendente instanceof Usuario);
  assert.ok(tecnico.obterPermissoes().includes('OS_ATUALIZAR'));
  assert.ok(atendente.obterPermissoes().includes('OS_CRIAR'));
  assert.equal(tecnico.calcularPrazoSla('CRITICA'), 4);
});
