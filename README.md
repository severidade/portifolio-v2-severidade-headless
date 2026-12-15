# Portfólio Severidade (v2 — WordPress Headless)

Nova Versão do portfólio pessoal de **Marco Severo**, desenvolvida em **React**, **TypeScript** e **Vite**, consumindo o **WordPress** como **CMS Headless** via REST API.

- **Ambiente v2 (Homologação/Transição):** `https://portifoliov2.severidade.com.br`
- **Back-end / CMS (WordPress):** `https://cms.severidade.com.br`

---

## Stack Tecnológica

- **Front-end:** React 19, TypeScript, Vite
- **Roteamento:** React Router DOM (`BrowserRouter`)
- **Gerenciamento de Estado Assíncrono / Cache:** TanStack Query (`@tanstack/react-query`)
- **Estilização:** CSS Modules + variáveis globais CSS (arquitetura inspirada em Atomic Design)
- **CMS Headless:** WordPress REST API (`/wp-json/wp/v2`) + Secure Custom Fields (SCF/ACF)
- **Deploy Automático:** GitHub Actions via FTP para hospedagem cPanel (HostGator)

---

## Estrutura do Projeto

```text
├── .github/
│   └── workflows/
│       └── deploy.yml          # Pipeline CI/CD de build e deploy via FTP
├── public/
│   ├── .htaccess               # Roteamento SPA + redirecionamento para og.php
│   ├── og.php                  # Geração dinâmica de meta tags Open Graph para crawlers
│   └── img/                    # Assets estáticos públicos
├── src/
│   ├── Components/
│   │   ├── atoms/              # Componentes atômicos (ex.: SocialLink)
│   │   ├── NavBar/             # Navegação principal
│   │   └── Footer/             # Rodapé institucional e redes sociais
│   ├── pages/
│   │   ├── Home.tsx            # Página inicial (/)
│   │   ├── Projects.tsx        # Listagem de projetos (/projetos)
│   │   ├── Project.tsx         # Estudo de caso individual (/projetos/:slug)
│   │   └── NotFound.tsx        # Página 404 (*)
│   ├── services/
│   │   └── api.ts              # Cliente de consumo da REST API do WordPress
│   ├── types/
│   │   └── wordpressApi.ts     # Contratos e tipagens da resposta da API
│   └── utils/
│       ├── customFields.ts     # Extração e tratamento de campos customizados (ACF/SCF)
│       └── seo.ts              # Atualização dinâmica de meta tags e higienização de HTML
├── index.html
├── package.json
└── vite.config.ts