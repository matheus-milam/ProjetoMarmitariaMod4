# AGENTS.md

Projeto Marmitaria (Módulo 4): API em Node.js + TypeScript e front-end em React, rodando com Docker Compose.
Este arquivo é lido pelo agente durante o desenvolvimento. Ele não roda junto com a aplicação.

## Stack

- Back-end: Express, Sequelize, MySQL 8, bcrypt, jsonwebtoken, cors, dotenv
- Front-end: React + Vite, react-router-dom, axios, zod, react-toastify
- Infra: Docker Compose (MySQL, backend, frontend e Nginx como proxy reverso)

## Estrutura

- `BackEnd/`
  - `server.ts`: CORS, `express.json()`, rotas, 404 e `errorHandler` (sempre nessa ordem)
  - `controllers/`: funções exportadas, uma por rota
  - `routes/`: um `Router` por recurso, exportado com `export default`
  - `entities/`: classes de domínio (campos `private`, `get`/`set` só com validação) e models Sequelize (`*model.ts`, com método de resposta que nunca expõe a senha)
  - `entities/associations.ts`: relacionamentos entre as tabelas
  - `middlewares/`: `requireAuth` (valida o JWT) e `errorHandler`
  - `validators/`, `utils/pagination.ts`, `errors/errors.ts`
- `FrontEnd/src/`: `pages/`, `componentes/`, `api/axios.ts`, `types/`, `utils/`
- `nginx/nginx.conf`: `/api/` vai para o backend e `/` vai para o frontend
- `docker-compose.yml`: só o Nginx publica porta (80)
- `docker-compose.dev.yml`: só para desenvolvimento, expõe o MySQL em 127.0.0.1:3307 para o DBeaver

## Comandos

- Subir tudo: `docker compose up -d --build` (na raiz). Acesse http://localhost
- Banco para o DBeaver: `docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d`
- Back-end local (dentro de `BackEnd`): `npm run dev`, `npm run build`, `npm start`
- Front-end local (dentro de `FrontEnd`): `npm run dev`, `npm run build`, `npm run lint`
- Checar tipos do back-end: `npx tsc --noEmit` (dentro de `BackEnd`)

## Padrões do código

- Nomes de funções e variáveis em português.
- Status HTTP: 201 criado, 204 sem conteúdo, 400 dados inválidos, 401 sem login, 403 sem permissão, 404 não encontrado, 409 conflito, 500 erro do servidor.
- Erros sempre no formato `{ "erro": "mensagem" }`, que o front mostra no toast.
- Listagens paginadas com `?pagina=1&limite=10`, respondendo `{ dados, pagina, limite, total, totalPaginas }`.
- Rotas protegidas usam `requireAuth`. O token vai em `Authorization: Bearer <token>`.
- Senha só com bcrypt (`BCRYPT_SALT_ROUNDS` do `.env`). Nunca colocar senha nem hash no payload do JWT ou na resposta.
- `PUT /usuarios/:id` edita os dados e `PATCH /usuarios/:id/senha` troca só a senha.

## Guardrails

- Não ler, mostrar ou alterar o `.env`. Variável nova entra só no `.env.example`, sem valor real.
- Não expor segredos (JWT_SECRET, senhas do banco) em código, logs ou respostas.
- Não instalar nem remover dependências sem pedir antes.
- Não alterar `docker-compose.yml`, `nginx/nginx.conf`, `package-lock.json` ou `opencode.json` sem pedir.
- Não publicar portas do banco, do backend ou do frontend no `docker-compose.yml`: só o Nginx fica exposto.
- Rodar `npx tsc --noEmit` no back-end e `npm run build` no front-end antes de finalizar uma tarefa.
