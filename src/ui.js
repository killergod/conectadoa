// Criar elementos HTML de forma segura
export function criarElemento(tag, classe = "", texto = "") {
  const elemento = document.createElement(tag);

  if (classe) {
    elemento.className = classe;
  }

  elemento.textContent = texto;

  return elemento;
}

// Exibir mensagens de sucesso ou erro
export function mostrarMensagem(elemento, texto, tipo = "sucesso") {
  elemento.textContent = texto;
  elemento.className = `mensagem ${tipo}`;

  elemento.setAttribute("role", tipo === "erro" ? "alert" : "status");
}

// Limpar mensagens
export function limparMensagem(elemento) {
  elemento.textContent = "";
  elemento.className = "mensagem";
}

// Formatar datas para o padrao brasileiro
export function formatarData(data) {
  if (!data) {
    return "-";
  }

  const [ano, mes, dia] = data.slice(0, 10).split("-");

  return `${dia}/${mes}/${ano}`;
}

// Controlar o botao durante uma requisicao
export function definirCarregamento(botao, carregando) {
  botao.disabled = carregando;
  botao.textContent = carregando ? "Salvando..." : "Salvar";
}
