<div align="center">
  <img src="minervacore/static/img/minervacore-logo-transp.png" alt="MinervaCore Logo" width="200"/>

  # MinervaCore 🧠
  
  **O Núcleo de Conhecimento e Documentação Oficial da MinervaBots (UFRJ)**
  
  [![Build Status](https://github.com/MinervaBots/MinervaCore/actions/workflows/deploy.yml/badge.svg)](https://github.com/MinervaBots/MinervaCore/actions)
  ![Docusaurus](https://img.shields.io/badge/Built_with-Docusaurus_3-3ebb2b?logo=docusaurus)
  ![Node](https://img.shields.io/badge/Node.js-v22-green?logo=node.js)
  ![License](https://img.shields.io/badge/License-MIT-blue)

  [Ver Documentação Online 🚀](https://minervacore.dev)
</div>

---

## 📖 Sobre o Projeto

O **MinervaCore** é uma plataforma central de documentação de conhecimento técnico. 

O objetivo deste projeto é centralizar o conhecimento técnico da equipe, facilitando o onboarding de novos membros e servindo como referência rápida para desenvolvimento de projetos robóticos dentro da MinervaBots.

Construído sobre o **Docusaurus 3**, o site oferece uma experiência moderna, rápida e otimizada para leitura técnica.

---

## 🚀 Como Contribuir

### ✍️ Só quero escrever conteúdo

**Não precisa instalar nada.**

- **Pelo editor do site:** acesse [minervacore.dev/editor](https://minervacore.dev/editor), entre com sua conta do GitHub e escreva com pré-visualização. O editor confere o conteúdo e abre o Pull Request para você.
- **Pelo próprio GitHub:** abra o arquivo em [`minervacore/docs/`](minervacore/docs) e clique no lápis ✏️, ou aperte <kbd>.</kbd> na página do repositório para abrir o editor web completo.

### 💻 Quero mexer no código do site

#### Opção 1: sem instalar nada (GitHub Codespaces)

[![Abrir no GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/MinervaBots/MinervaCore)

Abre um VS Code no navegador com tudo já instalado. Quando terminar de carregar, rode no terminal:

```bash
npm start
```

O site aparece numa aba de pré-visualização.

> Usa a cota gratuita da sua conta do GitHub: 120 horas por mês no plano Free e 180 no Pro, que estudantes ganham pelo [GitHub Education](https://education.github.com/pack). No Codespaces, o editor do site aceita só o login por token pessoal.

#### Opção 2: no seu computador

Pré-requisitos: [Node.js 22 LTS](https://nodejs.org/) e [Git](https://git-scm.com/).

```bash
git clone https://github.com/MinervaBots/MinervaCore.git
cd MinervaCore
npm install
npm start
```

O site abre em **http://localhost:3000/**. Os comandos funcionam tanto na raiz quanto dentro de `minervacore/`, e não é preciso configurar nada (os ajustes opcionais estão em [`minervacore/.env.example`](minervacore/.env.example)).

<details>
<summary><b>Deu erro? Problemas comuns</b></summary>

| O que aparece | O que fazer |
|---|---|
| `npm.ps1 não pode ser carregado porque a execução de scripts foi desabilitada` (PowerShell) | O Windows bloqueia scripts por padrão. Rode uma vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` ou use o Git Bash / Prompt de Comando. |
| `EBADENGINE` / `Unsupported engine` | Seu Node é antigo demais. Instale o 22 LTS. Quem usa `nvm` (Linux/macOS) ou `fnm`: `nvm use` / `fnm use` pega a versão certa do `.nvmrc`. |
| `Something is already running on port 3000`, ou a pergunta se quer usar outra porta | Outro programa está na porta 3000. Feche-o: o login com GitHub do editor só funciona nela. |
| A busca do site não encontra nada | Normal no `npm start`: o índice de busca só é gerado no build. Para testar, rode `npm run build` e depois `npm run serve`. |
| Baixei o ZIP em vez de clonar | Funciona, mas as páginas não mostram a data da última atualização, que vem do histórico do Git. |

</details>

---

## 🔐 Modo Edição (`/editor`)

A página de edição permite que membros escrevam conteúdo pelo navegador, sem abrir o
código: cada alteração vira um Pull Request no repositório.

O login é feito via **GitHub** — o membro clica em *Entrar com GitHub*, autoriza o
GitHub App `MinervaCore Editor` e volta autenticado. Só entra quem tem permissão de
escrita neste repositório.

Como o site é estático (GitHub Pages), a troca do código OAuth por um token acontece
num Cloudflare Worker minúsculo, que guarda o `client_secret`. O código dele e o passo
a passo de configuração estão em [`auth-worker/`](auth-worker/README.md).

O login antigo (senha da equipe + Personal Access Token) continua disponível como
alternativa, escondido atrás de *Entrar com token pessoal*.

---
