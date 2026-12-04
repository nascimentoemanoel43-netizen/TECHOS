import { requisicao } from './api.js';

const formulario = document.querySelector('#form-equipamento');
const clienteSelect = document.querySelector('#cliente_id');
const mensagem = document.querySelector('#mensagem');
const lista = document.querySelector('#lista-equipamentos');

async function carregarClientes() {
  const resposta = await requisicao('/clientes');
  clienteSelect.replaceChildren(new Option('Selecione um cliente', ''));
  for (const cliente of resposta.dados) clienteSelect.add(new Option(`${cliente.nome} (#${cliente.id})`, cliente.id));
}
async function carregarEquipamentos() {
  const resposta = await requisicao('/equipamentos');
  lista.replaceChildren();
  for (const item of resposta.dados) {
    const tr = document.createElement('tr');
    for (const valor of [item.id, item.cliente_nome, item.tipo, item.marca, item.modelo, item.numero_serie]) {
      const td = document.createElement('td'); td.textContent = valor ?? '—'; tr.append(td);
    }
    lista.append(tr);
  }
}
formulario.addEventListener('submit', async evento => {
  evento.preventDefault();
  try {
    const dados = Object.fromEntries(new FormData(formulario));
    dados.cliente_id = Number(dados.cliente_id);
    await requisicao('/equipamentos', { method: 'POST', body: JSON.stringify(dados) });
    mensagem.textContent = 'Equipamento cadastrado com sucesso.';
    formulario.reset();
    await carregarEquipamentos();
  } catch (erro) { mensagem.textContent = erro.message; }
});
Promise.all([carregarClientes(), carregarEquipamentos()]).catch(erro => { mensagem.textContent = erro.message; });
