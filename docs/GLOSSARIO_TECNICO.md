# Glossário técnico — TechOS

## Requisitos e organização
- **Requisito:** necessidade ou capacidade que o sistema deve atender.
- **BDD:** desenvolvimento orientado por comportamento, descrevendo cenários no formato Dado/Quando/Então.
- **INVEST:** critérios para histórias de usuário independentes, negociáveis, valiosas, estimáveis, pequenas e testáveis.
- **ISO/IEC 25010:** modelo de qualidade de produto de software.
- **Kanban:** método visual de gestão do fluxo de trabalho.
- **WIP:** limite de itens em andamento.
- **Daily Log:** registro diário do que foi feito, dificuldades e próximos passos.
- **Milestone:** marco que agrupa entregas por objetivo.
- **Planning Poker:** técnica colaborativa de estimativa.
- **Product Backlog:** lista priorizada de necessidades do produto.
- **RNF:** requisito não funcional, como segurança, desempenho e acessibilidade.
- **Sprint:** ciclo curto de trabalho com objetivo definido.

## Git e GitHub
- **Branch:** linha isolada de desenvolvimento.
- **Conventional Commits:** padrão de mensagens de commit, como `feat:`, `fix:` e `docs:`.
- **.gitignore:** lista arquivos que não devem entrar no Git.
- **Merge:** integração de alterações entre branches.
- **Conflito:** alterações incompatíveis que exigem resolução manual.
- **Pull Request (PR):** proposta de integração revisada.
- **Release/Tag:** identificação de uma versão entregue.
- **Variável de ambiente:** configuração externa ao código, usada para evitar dados sensíveis no repositório.

## Programação orientada a objetos
- **Classe:** estrutura que define atributos e métodos.
- **Objeto:** instância de uma classe.
- **Construtor:** método chamado ao criar uma instância.
- **Encapsulamento:** proteção do estado interno de um objeto.
- **Herança:** criação de classe derivada de outra.
- **Polimorfismo:** mesma operação com comportamentos diferentes conforme o objeto.
- **Singleton:** padrão que controla a existência de uma instância compartilhada.
- **Factory:** padrão que centraliza a criação de objetos.
- **MVC:** separação entre Model, View e Controller.
- **Code Review:** revisão do código por outra pessoa ou pelo próprio autor com checklist.
- **Refatoração:** melhoria interna sem alterar o comportamento esperado.

## Frontend, API e segurança
- **Wireframe:** representação estrutural de uma tela.
- **UI/UX:** interface do usuário e experiência de uso.
- **HTML semântico:** elementos que expressam o significado do conteúdo.
- **WCAG:** diretrizes internacionais de acessibilidade para conteúdo web.
- **Flexbox/Grid:** sistemas CSS para organizar layouts.
- **REST:** estilo arquitetural para APIs baseadas em recursos e HTTP.
- **HTTP:** protocolo de comunicação web.
- **JSON:** formato textual de troca de dados.
- **Payload:** conteúdo enviado em uma requisição ou resposta.
- **Fetch:** API do navegador para requisições HTTP.
- **async/await:** sintaxe para trabalhar com operações assíncronas.
- **bcrypt:** algoritmo de hash de senha com fator de custo.
- **JWT:** token assinado que transporta declarações de autenticação/autorização.
- **Middleware:** função intermediária no ciclo de requisição e resposta.
- **CORS:** mecanismo que controla requisições entre origens diferentes.

## Banco de dados e DevOps
- **DER:** Diagrama Entidade-Relacionamento.
- **PK:** chave primária que identifica unicamente uma linha.
- **FK:** chave estrangeira que referencia outra tabela.
- **DDL:** comandos de definição de estrutura, como CREATE e ALTER.
- **DML:** comandos de manipulação, como INSERT, UPDATE e DELETE.
- **Prepared statement:** consulta parametrizada que separa SQL dos valores.
- **SQL Injection:** ataque que tenta alterar consultas SQL por entrada maliciosa.
- **Migration:** arquivo versionado que altera a estrutura do banco.
- **ACID:** atomicidade, consistência, isolamento e durabilidade.
- **Índice:** estrutura que pode acelerar buscas e ordenações.
- **Teste de integração:** valida a interação entre componentes.
- **Cobertura:** medida de quanto do código foi exercitado pelos testes.
- **CI/CD:** integração e entrega/implantação contínuas.
- **Deploy:** publicação de uma aplicação em um ambiente.
- **HTTPS/SSL-TLS:** comunicação web criptografada.
- **Swagger/OpenAPI:** especificação e documentação estruturada de APIs.
