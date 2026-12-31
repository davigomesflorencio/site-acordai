# AGENTS.md — site-acordai

Guia de arquitetura, convenções e validações obrigatórias para trabalhar na landing page oficial do **Acordaí** (`davi.android.alarmapp`).

---

## Regras Obrigatórias

- **Validação antes de abrir ou atualizar PR**: execute sempre `npm run lint`, `npm run test`, `npm run build` e `npm run check` — todos devem passar sem erros nem avisos (`--max-warnings 0`).
- **Conteúdo sempre bilíngue**: qualquer texto novo ou alterado na interface deve ser atualizado em **ambos os idiomas** (`pt` e `en`) em `src/data/content.ts` (e em `src/data/privacyPolicy.tsx`, caso altere a política de privacidade).
- **Testes para novas interações e rotas**: ao adicionar novas seções interativas, rotas ou comportamentos de estado, adicione/atualize os testes em `src/__tests__/`.
- **Assets locais**: sirva imagens sempre de `public/` em formato `.webp`, com `width` e `height` explícitos para evitar CLS. Nunca referencie imagens hospedadas externamente (links da Play Store podem bloquear hotlink).
- **Sem coleta de dados / trackers**: o Acordaí é um app 100% offline e focado em privacidade. Não adicione scripts de rastreamento, anúncios ou cookies desnecessários sem solicitação explícita.

---

## Visão Geral do Projeto

- **Objetivo**: landing page promocional e página oficial de Política de Privacidade do app **Acordaí** (despertador nativo para relógios **Wear OS**).
- **Link do app na Play Store**: `https://play.google.com/store/apps/details?id=davi.android.alarmapp`
- **Stack**:
  - React 19 + TypeScript 5 (`strict: true`)
  - Vite 7
  - Tailwind CSS v4 (`@tailwindcss/vite`, tokens em `src/index.css`)
  - React Router v7 (`BrowserRouter`)
  - Lucide React para ícones
  - Vitest + React Testing Library + jsdom para testes

---

## Identidade Visual (Tokens em `src/index.css`)

A paleta segue a identidade visual do app Acordaí no Wear OS (Material 3 Expressive):

- `--color-teal-deep`: `#04241f` (superfícies escuras / contraste)
- `--color-teal-surface`: `#09352e` (cards destacados)
- `--color-teal-brand`: `#0e6b5d` (destaques e gradientes)
- `--color-mint`: `#8ee2d8` (CTAs principais, acentos e links ativos)
- `--color-cream`: `#f5f0dc` (títulos e texto de destaque)
- **Tipografia**: `Cal Sans` (`/fonts/calsans.woff2`, com `font-display: swap` e fallback calibrado) para títulos (`h1`, `h2`, `h3`) e stack system-ui para corpo de texto.

---

## Estrutura do Projeto

```
.github/workflows/pr-checks.yml  # Pipeline de PR (lint, test, build, check)
public/
  fonts/calsans.woff2            # Fonte display
  icon.webp                      # Ícone do app e favicon
  screenshots/                   # banner.webp e 1.webp..9.webp
scripts/
  check-build.mjs                # Checagens do dist/ (SEO, bundle gzip, imagens)
src/
  __tests__/App.test.tsx         # Testes de renderização, i18n, lightbox e rotas
  components/
    Header.tsx                   # Navegação sticky + seletor PT/EN + CTA Play Store
    Footer.tsx                   # Rodapé com links úteis e crédito do autor
    LanguageContext.tsx          # Contexto de idioma (pt/en) com localStorage
    PlayStoreButton.tsx          # Botão reutilizável da Google Play
    usePageMeta.ts               # Atualiza document.title e meta description por rota
  data/
    content.ts                   # Todo o copy da landing page em PT e EN + URLs
    privacyPolicy.tsx            # Seções da Política de Privacidade em PT e EN
  pages/
    LandingPage.tsx              # Página principal (/)
    PrivacyPolicyPage.tsx        # Política de Privacidade (/privacy-policy)
  test/setup.ts                  # Setup do Vitest + @testing-library/jest-dom
  App.tsx                        # Definição das rotas
  index.css                      # Tailwind v4 e tema da marca
  main.tsx                       # Bootstrap React
```

---

## Comandos

| Comando | Finalidade |
|---|---|
| `npm run dev` | Servidor local de desenvolvimento |
| `npm run lint` | ESLint (`--max-warnings 0`) |
| `npm run test` | Executa testes unitários e de componentes (`vitest run`) |
| `npm run test:watch` | Executa testes em modo watch |
| `npm run build` | `tsc -b` + `vite build` + cópia de `index.html` para `dist/privacy-policy/` e `dist/404.html` |
| `npm run check` | Executa `scripts/check-build.mjs` validando `dist/` |
| `npm run preview` | Visualiza o build de produção localmente |

---

## Convenções de Roteamento e Deploy Estático

- O script `build` gera `dist/privacy-policy/index.html` e `dist/404.html` para garantir funcionamento direto da rota `/privacy-policy` tanto em servidores Nginx quanto em hospedagens estáticas (GitHub Pages, Cloudflare Pages, Vercel).
- Se uma nova rota pública for criada em `src/App.tsx`, atualize o script `build` em `package.json` e a lista de checagens em `scripts/check-build.mjs`.
- O limite de tamanho do bundle JS principal em `scripts/check-build.mjs` é `150 KB` gzip. Evite adicionar dependências pesadas sem necessidade.
