import { requisicao } from './api.js';

const corpo = document.querySelector('#lista-os');
const mensagem = document.querySelector('#mensagem');

async function carregar() {
  try {
    const resposta = await requisicao('/os');
    corpo.replaceChildren();
    for (const os of resposta.dados) {
      const linha = document.createElement('tr');
      for (const valor of [os.id, os.cliente_nome, os.descricao, os.prioridade, os.status]) {
        const celula = document.createElement('td');
        celula.textContent = String(valor ?? '');
        linha.append(celula);
      }
      corpo.append(linha);
    }
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
}

document.querySelector('#sair').addEventListener('click', () => {
  sessionStorage.removeItem('techos_token');
  window.location.href = 'login.html';
});
carregar();
