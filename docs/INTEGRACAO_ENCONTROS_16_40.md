# Integração e roteiro dos Encontros 16–40

## Antes de começar
- Faça backup do repositório.
- Compare os arquivos deste pacote com os arquivos existentes.
- Mantenha os modelos originais dos Encontros 14–15; integre as novas classes sem apagar encapsulamento.

## Encontros 16–20 — POO, padrões e MVC
- 16: `Tecnico` e `Atendente` herdam de `Usuario`; os métodos `obterPermissoes()` demonstram polimorfismo e `calcularPrazoSla()` aplica regra por prioridade.
- 17: `DatabaseSingleton` mantém um único pool MySQL; `OrdemServicoFactory` valida e padroniza novos dados de OS.
- 18: controllers, routes, models, middlewares, config e views separam responsabilidades.
- 19: `package.json` lista dependências e scripts. Se já existir, faça merge manual; não o substitua sem comparar.
- 20: revise nomes, duplicação, validações, tratamento de erros e faça a release `v2.0-estrutura` somente após validar.

## Encontros 21–24 — UX e frontend
- 21: crie no Figma ou Penpot o protótipo das telas Login, Dashboard, Nova OS e Listagem/filtragem. Insira o link real no README.
- 22: páginas HTML semânticas, CSS responsivo, labels, foco visível e regiões `aria-live`.
- 23: formulários usam validação HTML e mensagens amigáveis. Se adicionar máscara ou biblioteca, documente a dependência.
- 24: JavaScript do navegador usa ES Modules em `src/views/js`; backend permanece CommonJS.

## Encontros 25–30 — API, integração e autenticação
- 25: CRUD REST em `/api/os`; os códigos 200, 201, 400, 401 e 404 são tratados.
- 26: frontend usa Fetch, async/await e try/catch.
- 27: login usa bcryptjs e JWT; `/api/os` exige `Authorization: Bearer <token>`.
- 28: execute `npm test`; os testes incluídos verificam Factory e saúde da API. Acrescente testes de login válido/inválido e CRUD com banco de teste antes de declarar cobertura completa.
- 29: CORS é configurável por `CORS_ORIGIN`; respostas seguem `{ sucesso, dados, mensagem }`.
- 30: faça fluxo real de login, criação e listagem; só então crie tag/release `v3.0-integracao`.

## Encontros 31–34 — Banco e qualidade
- 31: `database/schema.sql` cria as quatro tabelas, PK/FK e DER lógico. Produza o DER visual no Workbench e salve como `docs/der-techos.png`.
- 32: `mysql2` usa parâmetros `?` nas consultas. Evoluções de banco devem ser registradas em `database/migrations/`.
- 33: o índice `idx_os_status_data` está no schema. Para operações que alterem várias tabelas, use transação com `beginTransaction`, `commit` e `rollback`.
- 34: preencha `docs/RELATORIO_QUALIDADE.md` com medições reais.

## Encontros 35–40 — DevOps, deploy e entrega
- 35: rode Lighthouse no navegador e registre a pontuação real; salve a captura em `docs/lighthouse-score.png`.
- 36: workflow em `.github/workflows/ci.yml` executa testes em push e pull request.
- 37: deploy exige conta/serviço externo, banco hospedado, variáveis seguras e HTTPS. Não coloque segredos no Git.
- 38: consulte `docs/openapi.yaml`; atualize a documentação quando a API mudar.
- 39: `database/seed.sql` inclui dados fictícios. Crie usuário demo com senha hash via script local; não use senha real.
- 40: faça auditoria final, teste a URL pública e publique `v4.0-final` apenas quando estiver realmente entregue.

## Configuração local
1. `npm install`
2. Crie o banco executando `database/schema.sql` no MySQL.
3. Copie `.env.example` para `.env` e configure os dados locais.
4. Crie pelo menos um usuário com senha hash bcrypt (veja `docs/CRIAR_USUARIO_DEMO.md`).
5. `npm test`
6. `npm start`

## Pontos que precisam ser conferidos no projeto preexistente
A assinatura do construtor de `Usuario`, os nomes de atributos dos modelos existentes e o conteúdo de `.env.example` podem variar. Compare antes de integrar.
