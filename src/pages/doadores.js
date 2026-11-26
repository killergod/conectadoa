import {
  listarDoadores,
  buscarDoador,
  cadastrarDoador,
  editarDoador,
  excluirDoador,
} from "../api.js";

import { criarElemento, mostrarMensagem, limparMensagem, definirCarregamento } from "../ui.js";

export async function renderizarDoadores(app) {
  app.innerHTML = `
        <section class="pagina">
            <h2>Gerenciamento de Doadores</h2>
            <p>Cadastre e gerencie os doadores da organização.</p>

            <div class="layout-doadores">

                <section class="card">
                    <h3 id="titulo-formulario">Novo doador</h3>

                    <form id="form-doador">

                        <label>
                            Nome *
                            <input
                                type="text"
                                name="nome"
                                maxlength="150"
                                autocomplete="name"
                                required
                            />
                        </label>

                        <label>
                            E-mail
                            <input
                                type="email"
                                name="email"
                                maxlength="100"
                                autocomplete="email"
                            />
                        </label>

                        <label>
                            Telefone
                            <input
                                type="tel"
                                name="telefone"
                                maxlength="20"
                                autocomplete="tel"
                            />
                        </label>

                        <div class="acoes">
                            <button type="submit" class="btn primario">
                                Salvar
                            </button>

                            <button
                                type="button"
                                id="cancelar-edicao"
                                class="btn secundario"
                                hidden
                            >
                                Cancelar
                            </button>
                        </div>

                    </form>

                    <p id="mensagem-doador" class="mensagem" role="status"></p>
                </section>

                <section class="card">
                    <h3>Doadores cadastrados</h3>

                    <p id="total-doadores"></p>

                    <div id="lista-doadores">
                        Carregando...
                    </div>
                </section>

            </div>
        </section>
    `;

  const formulario = app.querySelector("#form-doador");
  const titulo = app.querySelector("#titulo-formulario");
  const mensagem = app.querySelector("#mensagem-doador");
  const lista = app.querySelector("#lista-doadores");
  const total = app.querySelector("#total-doadores");

  const botaoSalvar = formulario.querySelector('button[type="submit"]');

  const botaoCancelar = app.querySelector("#cancelar-edicao");

  const campoNome = formulario.querySelector('[name="nome"]');
  const campoEmail = formulario.querySelector('[name="email"]');
  const campoTelefone = formulario.querySelector('[name="telefone"]');

  let idEdicao = null;
  let ocupado = false;

  formulario.addEventListener("input", () => {
    limparMensagem(mensagem);
  });

  // Limpar o formulario e sair do modo de edicao
  function limparFormulario() {
    formulario.reset();

    idEdicao = null;

    titulo.textContent = "Novo doador";
    botaoCancelar.hidden = true;
  }

  // Criar o cartao de cada doador
  function cartaoDoador(doador) {
    const cartao = criarElemento("article", "cartao-doador");

    const nome = criarElemento("h4", "", doador.nome);

    const email = criarElemento("p", "", doador.email || "Sem e-mail");

    const telefone = criarElemento("p", "", doador.telefone || "Sem telefone");

    const acoes = criarElemento("div", "acoes");

    const editar = criarElemento("button", "btn secundario", "Editar");

    editar.type = "button";

    editar.addEventListener("click", async () => {
      if (ocupado) return;

      ocupado = true;

      limparMensagem(mensagem);

      try {
        const dados = await buscarDoador(doador.id_doador);

        idEdicao = dados.id_doador;

        campoNome.value = dados.nome;
        campoEmail.value = dados.email || "";
        campoTelefone.value = dados.telefone || "";

        titulo.textContent = "Editar doador";
        botaoCancelar.hidden = false;

        campoNome.focus();
      } catch (erro) {
        mostrarMensagem(mensagem, erro.message, "erro");
      } finally {
        ocupado = false;
      }
    });

    const excluir = criarElemento("button", "btn perigo", "Excluir");

    excluir.type = "button";

    excluir.addEventListener("click", async () => {
      if (ocupado) return;

      const confirmar = window.confirm(`Deseja excluir o doador ${doador.nome}?`);

      if (!confirmar) return;

      ocupado = true;
      excluir.disabled = true;

      limparMensagem(mensagem);

      try {
        await excluirDoador(doador.id_doador);

        if (idEdicao === doador.id_doador) {
          limparFormulario();
        }

        mostrarMensagem(mensagem, "Doador excluído com sucesso!");

        await carregarDoadores();
      } catch (erro) {
        mostrarMensagem(mensagem, erro.message, "erro");
      } finally {
        ocupado = false;
        excluir.disabled = false;
      }
    });

    acoes.append(editar, excluir);

    cartao.append(nome, email, telefone, acoes);

    return cartao;
  }

  // Consultar e atualizar a lista de doadores
  async function carregarDoadores() {
    lista.textContent = "Carregando...";

    try {
      const doadores = await listarDoadores();

      total.textContent = `Total de doadores: ${doadores.length}`;

      if (doadores.length === 0) {
        lista.textContent = "Nenhum doador cadastrado ainda.";

        return;
      }

      lista.replaceChildren(...doadores.map(cartaoDoador));
    } catch (erro) {
      total.textContent = "";
      lista.textContent = "Não foi possível carregar os doadores.";

      mostrarMensagem(mensagem, erro.message, "erro");
    }
  }

  // Cadastrar ou atualizar um doador
  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    if (ocupado) return;

    ocupado = true;

    limparMensagem(mensagem);

    const dados = {
      nome: campoNome.value.trim(),
      email: campoEmail.value.trim(),
      telefone: campoTelefone.value.trim(),
    };

    definirCarregamento(botaoSalvar, true);

    botaoCancelar.disabled = true;

    try {
      if (idEdicao === null) {
        await cadastrarDoador(dados);

        mostrarMensagem(mensagem, "Doador cadastrado com sucesso!");
      } else {
        await editarDoador(idEdicao, dados);

        mostrarMensagem(mensagem, "Doador atualizado com sucesso!");
      }

      limparFormulario();

      await carregarDoadores();
    } catch (erro) {
      mostrarMensagem(mensagem, erro.message, "erro");
    } finally {
      ocupado = false;
      definirCarregamento(botaoSalvar, false);
      botaoCancelar.disabled = false;
    }
  });

  // Cancelar a edicao
  botaoCancelar.addEventListener("click", () => {
    if (ocupado) return;

    limparFormulario();
    limparMensagem(mensagem);
  });

  // Carregar os doadores ao abrir a tela
  await carregarDoadores();
}
