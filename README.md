# ConectaDoa - Sistema de Gestão de Doações

## Sobre o projeto

O ConectaDoa é um sistema web desenvolvido para auxiliar ONGs na organização e no controle de doações.

O objetivo do sistema é centralizar as informações dos doadores e das doações, facilitando o gerenciamento das atividades da organização.

Este projeto dá continuidade ao trabalho desenvolvido no Projeto Integrador Extensionista I da UNIMAR.

## Etapas do desenvolvimento

### Aula 1 - Estrutura inicial

- Criação do repositório no GitHub.
- Configuração do ambiente de desenvolvimento.
- Criação do frontend com Vite+.
- Implementação do backend com Express.
- Implementação da rota de verificação da API.
- Integração inicial entre frontend e backend.

### Aula 2 - Backend e banco de dados

- Criação do banco de dados relacional.
- Implementação dos scripts schema.sql e seed.sql.
- Integração da API com o banco de dados.
- Implementação das rotas REST.
- Validação dos dados recebidos.
- Tratamento de erros.
- Proteção da integridade referencial.
- Documentação da API com OpenAPI 3.0.3.
- Realização de testes utilizando REST Client.

### Aula 3 - Frontend integrado à API

- Desenvolvimento da interface web.
- Implementação de uma Single Page Application (SPA).
- Navegação utilizando hash routing.
- Centralização das requisições HTTP.
- Gerenciamento de doadores.
- Registro e consulta de doações.
- Formulários com validação de dados.
- Mensagens de sucesso e erro.
- Layout responsivo com abordagem mobile-first.
- Testes funcionais e de responsividade.
- Verificação da qualidade do código.
- Compilação do frontend para produção.

## Funcionalidades implementadas

### Gerenciamento de doadores

- Listar doadores cadastrados.
- Cadastrar novos doadores.
- Editar informações dos doadores.
- Cancelar operações de edição.
- Excluir doadores sem doações vinculadas.
- Bloquear e-mails duplicados.
- Proteger doadores com histórico de doações.

### Gerenciamento de doações

- Selecionar um doador cadastrado.
- Informar a data da doação.
- Registrar observações.
- Adicionar múltiplos itens.
- Remover itens do formulário.
- Validar quantidades.
- Bloquear itens duplicados.
- Consultar o histórico de doações.

## Tecnologias utilizadas

### Frontend

- HTML5
- CSS3
- JavaScript Vanilla
- Vite+

### Backend

- Node.js
- Express
- dotenv
- mysql2

### Banco de dados

- MySQL/MariaDB
- XAMPP
- phpMyAdmin

### Ferramentas de desenvolvimento

- Visual Studio Code
- Git
- GitHub
- REST Client
- Swagger Editor
- OpenAPI 3.0.3

## Arquitetura do sistema

O sistema utiliza uma arquitetura organizada em três camadas:

1. Frontend: interface e interação com o usuário.
2. Backend: processamento das requisições e regras de negócio.
3. Banco de dados: armazenamento e relacionamento das informações.

O frontend se comunica com o backend por meio de uma API REST, utilizando requisições HTTP e dados no formato JSON.

## Estrutura principal do projeto

    conectadoa/
    ├── database/
    │   ├── schema.sql
    │   └── seed.sql
    ├── server/
    │   ├── routes/
    │   │   ├── doadores.js
    │   │   ├── doacoes.js
    │   │   └── itens.js
    │   ├── db.js
    │   ├── index.js
    │   └── validacao.js
    ├── src/
    │   ├── pages/
    │   │   ├── doadores.js
    │   │   └── doacoes.js
    │   ├── api.js
    │   ├── main.js
    │   ├── style.css
    │   └── ui.js
    ├── .env.example
    ├── .gitignore
    ├── api.http
    ├── index.html
    ├── openapi.yaml
    ├── package.json
    ├── vite.config.ts
    └── README.md

## Banco de dados

O banco de dados utiliza as seguintes tabelas:

- categoria
- item
- doador
- doacao
- doacao_item

Os relacionamentos entre as tabelas garantem a integridade das informações armazenadas.

O arquivo schema.sql contém a estrutura do banco de dados.

O arquivo seed.sql contém os dados iniciais utilizados para demonstração e testes.

## Como executar o projeto

### 1. Pré-requisitos

- Node.js
- Git
- Vite+
- XAMPP ou servidor MySQL/MariaDB
- Visual Studio Code (recomendado)

### 2. Clonar o repositório

```bash
git clone https://github.com/killergod/conectadoa.git
cd conectadoa
```

### 3. Instalar as dependências

```bash
vp install
```

### 4. Configurar o banco de dados

Abra o painel de controle do XAMPP.

Inicie os serviços Apache e MySQL.

Acesse o phpMyAdmin:

http://localhost/phpmyadmin

Execute os arquivos SQL na seguinte ordem:

1. database/schema.sql
2. database/seed.sql

O banco de dados utilizado pelo sistema é denominado conectadoa.

### 5. Configurar as variáveis de ambiente

Crie uma cópia do arquivo .env.example com o nome .env.

Configuração padrão para desenvolvimento local:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=conectadoa
```

Ajuste as configurações conforme o ambiente utilizado.

O arquivo .env não deve ser publicado no repositório.

As credenciais acima são destinadas exclusivamente ao ambiente local de desenvolvimento.

### 6. Iniciar o backend

No primeiro terminal, execute:

```bash
vp run api
```

A API estará disponível em:

http://localhost:3000

### 7. Iniciar o frontend

No segundo terminal, execute:

```bash
vp dev
```

Acesse o sistema pelo navegador:

http://localhost:5173

Mantenha o banco de dados e os dois terminais em execução.

## Rotas da API

| Método | Rota              | Descrição                        |
| ------ | ----------------- | -------------------------------- |
| GET    | /api/health       | Verificar o funcionamento da API |
| GET    | /api/doadores     | Listar doadores                  |
| GET    | /api/doadores/:id | Consultar um doador              |
| POST   | /api/doadores     | Cadastrar um doador              |
| PUT    | /api/doadores/:id | Atualizar um doador              |
| DELETE | /api/doadores/:id | Excluir um doador                |
| GET    | /api/itens        | Listar itens disponíveis         |
| GET    | /api/doacoes      | Listar doações                   |
| POST   | /api/doacoes      | Registrar uma doação             |

## Documentação da API

A documentação da API foi desenvolvida utilizando o padrão OpenAPI 3.0.3.

O arquivo openapi.yaml contém as especificações das rotas, parâmetros, requisições, respostas e modelos de dados.

Para visualizar a documentação, importe o arquivo no Swagger Editor:

https://editor.swagger.io/

O arquivo api.http contém as requisições utilizadas nos testes manuais da API por meio da extensão REST Client.

## Testes e validações

### Testes do backend

Foram realizados 15 testes manuais da API, todos aprovados.

Os testes contemplaram operações de cadastro, consulta, atualização, exclusão e validação de dados.

### Testes do frontend

| Teste                                  | Resultado |
| -------------------------------------- | --------- |
| Listagem de doadores                   | Aprovado  |
| Listagem de doações                    | Aprovado  |
| Cadastro de doador                     | Aprovado  |
| Validação de nome obrigatório          | Aprovado  |
| Bloqueio de e-mail duplicado           | Aprovado  |
| Edição de doador                       | Aprovado  |
| Cancelamento de edição                 | Aprovado  |
| Exclusão de doador                     | Aprovado  |
| Proteção de doador com doações         | Aprovado  |
| Registro de doação com múltiplos itens | Aprovado  |
| Adição e remoção de itens              | Aprovado  |
| Bloqueio de itens duplicados           | Aprovado  |
| Validação de quantidades inválidas     | Aprovado  |
| Responsividade em dispositivos móveis  | Aprovado  |

Resultado: 14 de 14 testes manuais aprovados.

Também foi validada uma melhoria de usabilidade para limpar mensagens anteriores quando o usuário modifica os campos do formulário de doadores.

## Qualidade do código

Para verificar a formatação e a qualidade do código:

```bash
vp check
```

Para realizar correções automáticas:

```bash
vp check --fix
```

Resultados da última verificação:

- 19 arquivos corretamente formatados.
- Nenhum aviso.
- Nenhum erro de lint.
- Nenhum erro de tipagem nos arquivos verificados.

## Compilação do projeto

Para gerar os arquivos do frontend destinados à produção:

```bash
vp build
```

Os arquivos compilados serão disponibilizados no diretório dist/.

A compilação foi realizada com sucesso.

## Próximas etapas

- Implementação do login.
- Autenticação de usuários.
- Controle de acesso e permissões.
- Continuidade do desenvolvimento conforme os requisitos do projeto.

## Informações acadêmicas

**Aluno:** Jesus Rodrigo de Oliveira

**Curso:** Análise e Desenvolvimento de Sistemas

**Disciplina:** Projeto Integrador Extensionista II

**Instituição:** UNIMAR

**Ano:** 2026

## Finalidade

Projeto desenvolvido para fins acadêmicos, com o objetivo de aplicar conhecimentos de desenvolvimento web, banco de dados, integração de sistemas e engenharia de software na construção de uma solução voltada às organizações do terceiro setor.
