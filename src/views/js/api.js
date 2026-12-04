
export const API_BASE = '/techos/api';

export function obterToken() {
  return sessionStorage.getItem('techos_token');
}

export async function requisicao(caminho, opcoes = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(opcoes.headers || {})
  };

  const token = obterToken();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const resposta = await fetch(`${API_BASE}${caminho}`, {
    ...opcoes,
    headers
  });

  const corpo = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    throw new Error(
      corpo.mensagem || `Falha HTTP ${resposta.status}`
    );
  }

  return corpo;
}
