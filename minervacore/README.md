# Site do MinervaCore

Este é o código do site, feito com [Docusaurus 3](https://docusaurus.io/).

**Como instalar, rodar e contribuir:** veja o [README principal](../README.md).

Resumo para quem já tem Node.js 22 e Git:

```bash
npm install   # instala as dependências
npm start     # site em http://localhost:3000/
```

Use `npm`, não `yarn`: o repositório tem só o `package-lock.json`, e um segundo
gerenciador criaria versões de dependências diferentes das usadas no deploy.

| Pasta | O que tem |
|---|---|
| `docs/` | As páginas de conteúdo (Markdown/MDX) |
| `src/pages/` | Páginas especiais: início e editor |
| `src/components/` | Componentes React, incluindo o editor |
| `src/utils/` | Lógica do editor: GitHub, login, verificação de conteúdo |
| `src/data/homeData.js` | Botões da página inicial |
| `static/` | Imagens e ícones |
