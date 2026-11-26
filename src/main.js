import "./style.css";

document.querySelector("#app").innerHTML = `
    <header>
        <h1>ConectaDoa</h1>
    </header>

    <main>
        <h2>Sistema de Gestão de Doações</h2>

        <p>Organização e controle de doações para ONGs.</p>

        <section class="card">
            <h3>Status do sistema</h3>

            <p id="status">Consultando API...</p>
            <p id="aplicacao"></p>
            <p id="hora"></p>
        </section>
    </main>

    <footer>
        Projeto Integrador Extensionista II - ADS
    </footer>
`;

async function verificarAPI() {
    try {
        const resposta = await fetch("/api/health");

        if (!resposta.ok) {
            throw new Error("Falha na comunicação com a API");
        }

        const dados = await resposta.json();

        document.querySelector("#status").textContent =
            "Status da API: " + dados.status;

        document.querySelector("#status").className = "online";

        document.querySelector("#aplicacao").textContent =
            "Aplicação: " + dados.app;

        document.querySelector("#hora").textContent =
            "Data e hora: " + new Date(dados.hora).toLocaleString("pt-BR");

    } catch (erro) {
        document.querySelector("#status").textContent =
            "Status da API: indisponível";

        document.querySelector("#status").className = "offline";
    }
}

verificarAPI();