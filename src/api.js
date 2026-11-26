const BASE_URL = "/api";

// Funcao central de comunicacao com a API
async function requisicao(caminho, metodo = "GET", dados) {
  const opcoes = {
    method: metodo,
  };

  if (dados !== undefined) {
    opcoes.headers = {
      "Content-Type": "application/json",
    };

    opcoes.body = JSON.stringify(dados);
  }

  const resposta = await fetch(BASE_URL + caminho, opcoes);

  if (!resposta.ok) {
    const corpo = await resposta.json().catch(() => ({}));

    throw new Error(corpo.erro || `Erro na requisição: ${resposta.status}`);
  }

  if (resposta.status === 204) {
    return null;
  }

  return resposta.json();
}

// Status do sistema
export function verificarAPI() {
  return requisicao("/health");
}

// Operacoes de doadores
export function listarDoadores() {
  return requisicao("/doadores");
}

export function buscarDoador(id) {
  return requisicao(`/doadores/${id}`);
}

export function cadastrarDoador(dados) {
  return requisicao("/doadores", "POST", dados);
}

export function editarDoador(id, dados) {
  return requisicao(`/doadores/${id}`, "PUT", dados);
}

export function excluirDoador(id) {
  return requisicao(`/doadores/${id}`, "DELETE");
}

// Catalogo de itens
export function listarItens() {
  return requisicao("/itens");
}

// Operacoes de doacoes
export function listarDoacoes() {
  return requisicao("/doacoes");
}

export function cadastrarDoacao(dados) {
  return requisicao("/doacoes", "POST", dados);
}
