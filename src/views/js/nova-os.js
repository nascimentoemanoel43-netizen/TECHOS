import { requisicao } from './api.js';

const formulario = document.querySelector('#form-os');
const mensagem = document.querySelector('#mensagem');
const clienteSelect = document.querySelector('#cliente_id');
const equipamentoSelect = document.querySelector('#equipamento_id');

async function carregarClientes() {
  const resposta = await requisicao('/clientes');
  clienteSelect.replaceChildren(new Option('Selecione um cliente', ''));
  for (const cliente of resposta.dados) clienteSelect.add(new Option(`${cliente.nome} (#${cliente.id})`, cliente.id));
}
async function carregarEquipamentos(clienteId) {
  equipamentoSelect.replaceChildren(new Option('Sem equipamento específico', ''));
  if (!clienteId) return;
  const resposta = await requisicao(`/equipamentos?cliente_id=${encodeURIComponent(clienteId)}`);
  for (const item of resposta.dados) {
    equipamentoSelect.add(new Option(`${item.tipo} ${item.marca || ''} ${item.modelo || ''} — Série ${item.numero_serie}`, item.id));
  }
}
clienteSelect.addEventListener('change', async () => {
  try { await carregarEquipamentos(clienteSelect.value); }
  catch (erro) { mensagem.textContent = erro.message; }
});
formulario.addEventListener('submit', async evento => {
  evento.preventDefault();
  try {
    const dados = Object.fromEntries(new FormData(formulario));
    dados.cliente_id = Number(dados.cliente_id);
    dados.equipamento_id = dados.equipamento_id ? Number(dados.equipamento_id) : null;
    await requisicao('/os', { method: 'POST', body: JSON.stringify(dados) });
    mensagem.textContent = 'Ordem de serviço criada com sucesso.';
    formulario.reset();
    await carregarEquipamentos('');
  } catch (erro) { mensagem.textContent = erro.message; }
});
carregarClientes().catch(erro => { mensagem.textContent = erro.message; });
