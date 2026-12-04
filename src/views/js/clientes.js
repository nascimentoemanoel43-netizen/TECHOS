import { requisicao } from './api.js';

const formulario = document.querySelector('#form-cliente');
const mensagem = document.querySelector('#mensagem');
const lista = document.querySelector('#lista-clientes');

async function carregarClientes() {
  const resposta = await requisicao('/clientes');
  lista.replaceChildren();
  for (const cliente of resposta.dados) {
    const tr = document.createElement('tr');
    for (const valor of [cliente.id, cliente.nome, cliente.email, cliente.telefone]) {
      const td = document.createElement('td');
      td.textContent = valor ?? '—';
      tr.append(td);
    }
    lista.append(tr);
  }
}
formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  try {
    const dados = Object.fromEntries(new FormData(formulario));
    await requisicao('/clientes', { method: 'POST', body: JSON.stringify(dados) });
    mensagem.textContent = 'Cliente cadastrado com sucesso.';
    formulario.reset();
    await carregarClientes();
  } catch (erro) { mensagem.textContent = erro.message; }
});
carregarClientes().catch(erro => { mensagem.textContent = erro.message; });
