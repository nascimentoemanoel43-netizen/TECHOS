# TechOS — complemento de documentação (Encontros 16–40)

## Arquitetura
Backend em Node.js + Express, organizado em MVC e acesso ao MySQL por `mysql2/promise`. O frontend fica em `src/views` e consome a API REST com Fetch.

## Instalação local
1. Instale Node.js 20 ou superior e MySQL.
2. Copie `.env.example` para `.env` e configure as variáveis.
3. Crie o banco e tabelas executando `database/schema.sql`.
4. Na raiz do projeto, execute `npm install`.
5. Execute `npm test` e depois `npm start`.

## Execução
- API: `http://localhost:3000`
- Saúde: `GET /api/health`
- Login: `POST /api/login`
- Ordens de serviço: `/api/os`

## Segurança
Senhas são armazenadas com bcrypt. Rotas de OS exigem JWT. Consultas usam parâmetros preparados. Configure `JWT_SECRET` forte e mantenha `.env` fora do Git.

## Limites
Pontuação Lighthouse, deploy HTTPS, URL pública, status de CI e protótipo visual só devem ser registrados depois de execução real. Consulte `docs/INTEGRACAO_ENCONTROS_16_40.md`.
