
import { requisicao } from './api.js';

const formulario = document.querySelector('#form-login');
const mensagem = document.querySelector('#mensagem');

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const dados = Object.fromEntries(new FormData(formulario));

  try {
    const resposta = await requisicao('/login', {
      method: 'POST',
      body: JSON.stringify(dados)
    });

    sessionStorage.setItem('techos_token', resposta.dados.token);

    window.location.href = 'dashboard.html';
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
});
