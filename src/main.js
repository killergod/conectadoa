import "./style.css";
import { renderizarDoadores } from "./pages/doadores.js";
import { renderizarDoacoes } from "./pages/doacoes.js";

const app = document.querySelector("#app");

// Rotas do sistema
const rotas = {
  "#/doadores": renderizarDoadores,
  "#/doacoes": renderizarDoacoes,
};

// Controlar a navegacao entre as telas
async function navegar() {
  const hash = window.location.hash;

  const rota = Object.hasOwn(rotas, hash) ? hash : "#/doadores";

  // Destacar o menu selecionado
  document.querySelectorAll("nav a").forEach((link) => {
    if (link.getAttribute("href") === rota) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  // Limpar o conteudo anterior
  app.replaceChildren();

  try {
    await rotas[rota](app);
  } catch (erro) {
    const mensagem = document.createElement("p");

    mensagem.className = "mensagem erro";
    mensagem.textContent = erro.message;
    mensagem.setAttribute("role", "alert");

    app.replaceChildren(mensagem);
  }
}

// Identificar mudancas no endereco
window.addEventListener("hashchange", () => {
  void navegar();
});

// Carregar a tela inicial
void navegar();
