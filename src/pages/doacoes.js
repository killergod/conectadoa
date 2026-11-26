import { listarDoadores, listarItens, listarDoacoes, cadastrarDoacao } from "../api.js";

import {
  criarElemento,
  mostrarMensagem,
  limparMensagem,
  formatarData,
  definirCarregamento,
} from "../ui.js";

export async function renderizarDoacoes(app) {
  app.innerHTML = `
        <section class="pagina">
            <h2>Gerenciamento de Doações</h2>
            <p>Registre e consulte as doações recebidas pela organização.</p>

            <section class="card">
                <h3>Nova doação</h3>

                <form id="form-doacao">

                    <label>
                        Doador *
                        <select name="id_doador" required>
                            <option value="">Selecione um doador</option>
                        </select>
                    </label>

                    <label>
                        Data da doação *
                        <input type="date" name="data_doacao" required />
                    </label>

                    <label>
                        Observação
                        <textarea
                            name="observacao"
                            maxlength="255"
                            rows="3"
                        ></textarea>
                    </label>

                    <fieldset>
                        <legend>Itens da doação</legend>

                        <div id="itens-doacao"></div>

                        <button
                            type="button"
                            id="adicionar-item"
                            class="btn secundario"
                        >
                            + Adicionar item
                        </button>
                    </fieldset>

                    <div class="acoes">
                        <button type="submit" class="btn primario" disabled>
                            Salvar
                        </button>
                    </div>

                </form>

                <p id="mensagem-doacao" class="mensagem" role="status"></p>
            </section>

            <section class="card">
                <h3>Histórico de doações</h3>

                <p id="total-doacoes"></p>

                <div id="lista-doacoes">
                    Carregando...
                </div>
            </section>

        </section>
    `;

  const formulario = app.querySelector("#form-doacao");
  const mensagem = app.querySelector("#mensagem-doacao");

  const campoDoador = formulario.querySelector('[name="id_doador"]');
  const campoData = formulario.querySelector('[name="data_doacao"]');
  const campoObservacao = formulario.querySelector('[name="observacao"]');

  const listaItens = app.querySelector("#itens-doacao");
  const listaDoacoes = app.querySelector("#lista-doacoes");
  const total = app.querySelector("#total-doacoes");

  const botaoAdicionar = app.querySelector("#adicionar-item");

  const botaoSalvar = formulario.querySelector('button[type="submit"]');

  let catalogo = [];
  let ocupado = false;

  botaoAdicionar.disabled = true;

  // Obter a data atual no horario local
  function dataAtual() {
    const hoje = new Date();

    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
  }

  campoData.value = dataAtual();

  // Adicionar uma linha de item ao formulario
  function adicionarItem() {
    const linha = criarElemento("div", "linha-item");

    const labelItem = criarElemento("label", "", "Item *");

    const selecao = document.createElement("select");

    selecao.className = "campo-item";
    selecao.required = true;

    selecao.append(new Option("Selecione um item", ""));

    for (const item of catalogo) {
      selecao.append(new Option(`${item.nome} (${item.unidade})`, String(item.id_item)));
    }

    labelItem.append(selecao);

    const labelQuantidade = criarElemento("label", "", "Quantidade *");

    const quantidade = document.createElement("input");

    quantidade.type = "number";
    quantidade.className = "campo-quantidade";
    quantidade.min = "1";
    quantidade.step = "1";
    quantidade.value = "1";
    quantidade.required = true;

    labelQuantidade.append(quantidade);

    const remover = criarElemento("button", "btn perigo", "Remover");

    remover.type = "button";

    remover.addEventListener("click", () => {
      if (ocupado) return;

      if (listaItens.children.length === 1) {
        mostrarMensagem(mensagem, "Informe pelo menos um item", "erro");

        return;
      }

      linha.remove();
    });

    linha.append(labelItem, labelQuantidade, remover);

    listaItens.append(linha);
  }

  // Criar o cartao de uma doacao
  function cartaoDoacao(doacao) {
    const cartao = criarElemento("article", "cartao-doacao");

    const nome = criarElemento("h4", "", doacao.doador.nome);

    const data = criarElemento("p", "", `Data: ${formatarData(doacao.data_doacao)}`);

    const observacao = criarElemento("p", "", doacao.observacao || "Sem observação");

    const itens = criarElemento("ul", "lista-itens");

    for (const item of doacao.itens) {
      const descricao = criarElemento(
        "li",
        "",
        `${item.nome} - ${item.quantidade} (${item.unidade})`,
      );

      itens.append(descricao);
    }

    cartao.append(nome, data, observacao, itens);

    return cartao;
  }

  // Consultar o historico de doacoes
  async function carregarDoacoes() {
    listaDoacoes.textContent = "Carregando...";

    try {
      const doacoes = await listarDoacoes();

      total.textContent = `Total de doações: ${doacoes.length}`;

      if (doacoes.length === 0) {
        listaDoacoes.textContent = "Nenhuma doação registrada ainda.";

        return;
      }

      listaDoacoes.replaceChildren(...doacoes.map(cartaoDoacao));
    } catch (erro) {
      total.textContent = "";

      listaDoacoes.textContent = "Não foi possível carregar as doações.";

      mostrarMensagem(mensagem, erro.message, "erro");
    }
  }

  // Carregar os doadores e o catalogo de itens
  async function carregarFormulario() {
    try {
      const [doadores, itens] = await Promise.all([listarDoadores(), listarItens()]);

      catalogo = itens;

      for (const doador of doadores) {
        campoDoador.append(new Option(doador.nome, String(doador.id_doador)));
      }

      if (doadores.length === 0) {
        mostrarMensagem(mensagem, "Cadastre um doador antes de registrar uma doação.", "erro");

        return;
      }

      if (catalogo.length === 0) {
        mostrarMensagem(mensagem, "Nenhum item disponível no catálogo.", "erro");

        return;
      }

      adicionarItem();

      botaoAdicionar.disabled = false;
      botaoSalvar.disabled = false;
    } catch (erro) {
      mostrarMensagem(mensagem, erro.message, "erro");
    }
  }

  // Adicionar novos itens
  botaoAdicionar.addEventListener("click", () => {
    if (ocupado) return;

    limparMensagem(mensagem);
    adicionarItem();
  });

  // Registrar uma nova doacao
  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    if (ocupado || botaoSalvar.disabled) return;

    limparMensagem(mensagem);

    const linhas = listaItens.querySelectorAll(".linha-item");

    const itens = Array.from(linhas).map((linha) => ({
      id_item: Number(linha.querySelector(".campo-item").value),

      quantidade: Number(linha.querySelector(".campo-quantidade").value),
    }));

    // Impedir itens duplicados
    const ids = itens.map((item) => item.id_item);

    if (new Set(ids).size !== ids.length) {
      mostrarMensagem(mensagem, "O mesmo item não pode aparecer mais de uma vez.", "erro");

      return;
    }

    const dados = {
      id_doador: Number(campoDoador.value),
      data_doacao: campoData.value,
      observacao: campoObservacao.value.trim() || null,
      itens,
    };

    ocupado = true;

    definirCarregamento(botaoSalvar, true);
    botaoAdicionar.disabled = true;

    try {
      await cadastrarDoacao(dados);

      formulario.reset();

      campoData.value = dataAtual();

      listaItens.replaceChildren();

      adicionarItem();

      mostrarMensagem(mensagem, "Doação registrada com sucesso!");

      await carregarDoacoes();
    } catch (erro) {
      mostrarMensagem(mensagem, erro.message, "erro");
    } finally {
      ocupado = false;

      definirCarregamento(botaoSalvar, false);
      botaoAdicionar.disabled = false;
    }
  });

  // Carregar os dados ao abrir a tela
  await Promise.all([carregarFormulario(), carregarDoacoes()]);
}
