# TechOS — complemento dos Encontros 16 a 40

Este pacote foi preparado para complementar o repositório TechOS existente, preservando os arquivos dos Encontros 1 a 15.

## Como integrar com segurança

1. Faça uma cópia da pasta atual `C:\xampp\htdocs\techos`.
2. Extraia o conteúdo deste ZIP dentro da pasta `techos`, mantendo a estrutura de pastas.
3. **Não substitua automaticamente** arquivos que já existirem. Em especial, compare `package.json`, `.env.example`, `README.md` e arquivos de `src/models`.
4. O arquivo `README_COMPLEMENTO.md` explica as seções que devem ser incorporadas ao README atual.
5. Confira `docs/INTEGRACAO_ENCONTROS_16_40.md` antes de executar.

## Stack preservada

Node.js + Express + MySQL, JavaScript com CommonJS no backend (`require`/`module.exports`). O frontend usa módulos ES nativos do navegador quando necessário. Não há migração para PHP.

## Importante sobre evidências externas

O pacote fornece código, documentação, modelos e roteiros. Ele **não finge** que foram realizados:
- protótipo Figma/Penpot;
- execução real do Lighthouse e captura de pontuação;
- publicação em nuvem, domínio ou HTTPS;
- execução de GitHub Actions no seu repositório;
- criação/mesclagem de Issues, Pull Requests, milestones e releases.

Essas atividades dependem da sua conta, do ambiente do SENAI ou de execução real. Os roteiros indicam como concluí-las e registrar evidências verdadeiras.

## Compatibilidade com os modelos existentes

Os arquivos `Tecnico.js` e `Atendente.js` estendem `Usuario.js` e presumem que o construtor de `Usuario` recebe `(nome, email, senha)` ou `(nome, email, senhaHash)`. Se a assinatura no seu projeto for diferente, ajuste somente a chamada `super(...)`, preservando a validação e encapsulamento existentes.
