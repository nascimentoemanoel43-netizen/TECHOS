const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../../src/app');

test('GET /api/health responde 200 e envelope JSON padrão', async () => {
  const resposta = await request(app).get('/api/health');
  assert.equal(resposta.status, 200);
  assert.equal(resposta.body.sucesso, true);
  assert.equal(resposta.body.dados.status, 'online');
});

test('Páginas principais do sistema estão disponíveis', async () => {
  for (const caminho of [
    '/techos/', '/techos/dashboard.html', '/techos/nova-os.html',
    '/techos/clientes.html', '/techos/equipamentos.html'
  ]) {
    const resposta = await request(app).get(caminho);
    assert.equal(resposta.status, 200, `Falha em ${caminho}`);
    assert.match(resposta.headers['content-type'], /text\/html/);
  }
});
