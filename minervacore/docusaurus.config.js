// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';
import {existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {execSync} from 'node:child_process';

const envFile = resolve(process.cwd(), '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

function hasGitHistory() {
  try {
    execSync('git rev-parse --is-inside-work-tree', {stdio: 'ignore'});
    return true;
  } catch {
    return false;
  }
}
const showLastUpdate = hasGitHistory();

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'MinervaCore',
  tagline: 'O núcleo de conhecimento da MinervaBots',
  favicon: 'img/minervacore-logo-transp.png',

  // Configurações para o GitHub Pages
  url: 'https://minervacore.dev',
  baseUrl: '/',
  organizationName: 'MinervaBots',
  projectName: 'MinervaCore',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  // 'throw': link quebrado faz o build falhar, então nenhum volta para o site.
  // Para conteúdo ainda não escrito, deixe o link do card vazio ("Em breve").
  onBrokenLinks: 'throw',
  onDuplicateRoutes: 'warn',
  onBrokenAnchors: 'warn',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  plugins: [
  [
    require.resolve("@easyops-cn/docusaurus-search-local"),
    {
      hashed: true,
      language: ["en", "pt"],
      indexDocs: true,
      indexBlog: false,
    },
  ],
],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          showLastUpdateAuthor: showLastUpdate,
          showLastUpdateTime: showLastUpdate,
        },
        blog: false,
        // {
        //   showReadingTime: true,
        //   feedOptions: {
        //     type: ['rss', 'atom'],
        //     xslt: true,
        //   },
        //   onInlineTags: 'warn',
        //   onInlineAuthors: 'warn',
        //   onUntruncatedBlogPosts: 'warn',
        // },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/equipe-rc.jpg', // imagem de compartilhamento

      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },

      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      
      navbar: {
        title: 'MinervaCore',

        logo: {
          alt: 'MinervaCore Logo',
          src: 'img/minervacore-logo-transp.png',
        },

        items: [
          {
            type: 'docSidebar',  // Tipo especial que linka para uma sidebar
            sidebarId: 'programacaoSidebar', // Tem que ser o mesmo nome do sidebars.js
            position: 'left',
            label: 'Programação',
          },

          {
            type: 'docSidebar',
            sidebarId: 'arquiteturaSidebar',
            position: 'left',
            label: 'Arq. Hardware',
          },

          {
            type: 'docSidebar',
            sidebarId: 'eletronicaSidebar',
            position: 'left',
            label: 'Eletrônica',
          },

          {
            to: '/editor',
            label: 'Modo Edição',
            position: 'right',
          },

          {
            href: 'https://github.com/MinervaBots',
            label: 'GitHub',
            position: 'right',
          },

          {
            href: 'https://gitlab.com/MinervaBots',
            label: 'GitLab',
            position: 'right',
          },
        ],
      },
      
      footer: 
      {
        style: 'dark',
        logo: 
        {
          alt: 'MinervaBots Logo',
          src: 'img/minervabots-logo-compl.png',
          href: 'https://minervabots.ufrj.br',
        },

        links: 
        [
          {
            title: 'Redes Sociais',
            items: [
              {
                label: 'Instagram',
                href: 'https://instagram.com/minervabots',
              },
              {
                label: 'MinervaBots Site',
                href: 'https://minervabots.poli.ufrj.br',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} MinervaBots. Conteúdo sob licença <a href="https://creativecommons.org" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>. Built with Docusaurus.`,
      },
      
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['cpp', 'python', 'dart', 'bash', 'json', 'cmake', 'c', 'yaml', 'ini', 'makefile', 'arduino'],
      },
    }),

    customFields: 
    {
      adminPass: process.env.SITE_ACCESS_PASS,

      // Login via GitHub (OAuth). Nenhum dos dois é segredo (o client_secret
      // fica só no Cloudflare Worker), então já vêm preenchidos: o login
      // funciona rodando local sem configurar nada. As variáveis de ambiente
      // continuam podendo sobrescrever.
      githubClientId: process.env.GH_OAUTH_CLIENT_ID || 'Iv23li9ZhsrVZIL3UWnN',
      authWorkerUrl: process.env.AUTH_WORKER_URL || 'https://minervacore-auth.minervacore.workers.dev',

      // Endereços cadastrados no GitHub App e no Worker. Em qualquer outro
      // (outra porta, Codespaces) o login com GitHub não tem como funcionar,
      // então o editor esconde o botão e oferece o login por token.
      oauthOrigins: ['https://minervacore.dev', 'http://localhost:3000'],
    },
};

export default config;
