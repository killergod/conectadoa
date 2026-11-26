# ConectaDoa - Sistema de Gestão de Doações

## Sobre o projeto

O ConectaDoa é um sistema web desenvolvido para auxiliar
ONGs na organização e no controle de doações.

O objetivo do sistema é centralizar as informações dos
doadores e das doações, facilitando o trabalho dos
coordenadores e voluntários.

Este projeto dá continuidade ao trabalho desenvolvido
no Projeto Integrador Extensionista I.

## Atividade 1 - Estrutura inicial

Nesta primeira etapa, foi criada a estrutura inicial
do sistema, incluindo o frontend, o backend e a
comunicação entre eles.

## Tecnologias utilizadas

- HTML
- CSS
- JavaScript
- Vite+
- Node.js
- Express
- dotenv
- Git e GitHub

## Como executar o projeto

É necessário ter o Git e o Vite+ instalados no computador.

Após baixar ou clonar o repositório, abra a pasta do
projeto no Visual Studio Code.

Instale as dependências:

```bash
vp install
```

Crie uma cópia do arquivo .env.example com o nome .env.

O arquivo deve conter a seguinte configuração:

```env
PORT=3000
```

No primeiro terminal, execute a API:

```bash
vp run api
```

No segundo terminal, execute o frontend:

```bash
vp dev
```

Mantenha os dois terminais em execução.

Acesse o sistema pelo navegador:

http://localhost:5173

## Teste da API

A API pode ser acessada diretamente pelo endereço:

http://localhost:3000/api/health

A página inicial apresenta o status da API,
o nome da aplicação, a data e a hora retornadas
pelo servidor.

## Próximas etapas

- Implementação do banco de dados.
- Desenvolvimento das telas do sistema.
- Implementação do login e controle de acesso.

## Informações acadêmicas

Aluno: Jesus Rodrigo de Oliveira

Curso: Análise e Desenvolvimento de Sistemas

Disciplina: Projeto Integrador Extensionista II

Instituição: UNIMAR