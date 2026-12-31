<div align="center">
  <img src="public/screenshots/banner.webp" alt="Banner do Acordaí — despertador para relógios Wear OS" width="100%" />
</div>

# Acordaí — Landing Page

Landing page oficial do aplicativo **Acordaí**, despertador nativo para relógios **Wear OS** desenvolvido em Kotlin com Jetpack Compose e Material 3 Expressive.

- 📱 **Google Play:** [Acordaí na Play Store](https://play.google.com/store/apps/details?id=davi.android.alarmapp)
- 👨‍💻 **Desenvolvedor:** [Davi Gomes Florencio](https://davigomesflorencio.com.br/)

---

## 📸 Prints

| Hero & Apresentação | Recursos do App |
|---|---|
| ![Hero da landing page do Acordaí](assets/print-home.webp) | ![Grade de recursos do Acordaí](assets/print-features.webp) |
| **Galeria de Telas Wear OS** | **Política de Privacidade** |
| ![Galeria de telas do Acordaí no relógio](assets/print-screens.webp) | ![Página de Política de Privacidade do Acordaí](assets/print-privacy.webp) |

---

## ✨ Recursos da Landing Page

- **Apresentação do app** com identidade visual inspirada no Acordaí (verde-petróleo, menta e creme) e fonte **Cal Sans**.
- **Bilíngue (PT-BR / EN)** com detecção automática do idioma do navegador e alternância persistida em `localStorage`.
- **Galeria interativa de telas Wear OS** com as 9 capturas circulares do relógio e modal lightbox com navegação por clique e teclado (`←`, `→`, `Esc`).
- **Política de Privacidade dedicada** em `/privacy-policy` (com redirecionamento de `/acordai/privacy-policy`).
- **SEO configurado** com Open Graph, Twitter Card e dados estruturados JSON-LD (`SoftwareApplication`).

---

## 🚀 Stack

- **[React 19](https://react.dev/)** + **[TypeScript 5](https://www.typescriptlang.org/)**
- **[Vite 7](https://vitejs.dev/)**: servidor de desenvolvimento e build de produção
- **[Tailwind CSS v4](https://tailwindcss.com/)**: configuração CSS-first em `src/index.css`
- **[React Router v7](https://reactrouter.com/)**: roteamento SPA
- **[Lucide React](https://lucide.dev/)**: ícones
- **[Vitest](https://vitest.dev/)** + **[Testing Library](https://testing-library.com/)**: testes unitários e de componentes

---

## 📄 Rotas

| Rota | Página |
|---|---|
| `/` | Landing page principal do Acordaí (hero, recursos, galeria de telas, privacidade e CTA) |
| `/privacy-policy` | Política de privacidade bilíngue (PT-BR / EN) |
| `/acordai/privacy-policy` | Redireciona para `/privacy-policy` |

---

## 🏃 Como executar

Requisitos: **Node.js 22.22+** (ou **24+**) e npm.

```bash
git clone https://github.com/davigomesflorencio/site-acordai.git
cd site-acordai
npm install
npm run dev
```

### Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe o servidor de desenvolvimento do Vite |
| `npm run lint` | Roda ESLint sem erros nem avisos (`--max-warnings 0`) |
| `npm run test` | Executa a suíte de testes com Vitest |
| `npm run test:watch` | Executa os testes em modo watch |
| `npm run build` | Valida tipos (`tsc -b`), gera o build em `dist/` e cria fallbacks de rota (`privacy-policy/index.html` e `404.html`) |
| `npm run check` | Valida integridade do build (SEO, assets, orçamento de JS gzip e imagens locais) |
| `npm run preview` | Serve o build de `dist/` localmente |

---

## 📂 Estrutura

```
├── .github/workflows/
│   └── pr-checks.yml            # CI em PRs: lint, testes, build e check-build
├── assets/                      # Prints do site exibidos neste README
├── public/
│   ├── fonts/calsans.woff2      # Fonte Cal Sans
│   ├── icon.webp                # Ícone do app / favicon
│   └── screenshots/             # banner.webp e 1.webp..9.webp
├── scripts/
│   └── check-build.mjs          # Verificações automatizadas do build
├── src/
│   ├── __tests__/               # Testes de UI e navegação (Vitest + RTL)
│   ├── components/              # Header, Footer, PlayStoreButton, LanguageContext, usePageMeta
│   ├── data/                    # content.ts (PT/EN) e privacyPolicy.tsx
│   ├── pages/                   # LandingPage.tsx e PrivacyPolicyPage.tsx
│   ├── test/setup.ts            # Setup do jsdom / jest-dom
│   ├── App.tsx                  # Rotas
│   ├── index.css                # Tailwind v4 e tokens da marca
│   └── main.tsx                 # Entry point
├── AGENTS.md                    # Guia e convenções para agentes de IA
├── index.html                   # Meta tags, Open Graph e JSON-LD
├── vite.config.ts
└── vitest.config.ts
```

---

## ⚙️ CI / Pipeline de PR

A cada Pull Request para `main`, o workflow `.github/workflows/pr-checks.yml` (**Testes, lint e build**) executa:

1. `npm ci`
2. `npm run lint`
3. `npm run test`
4. `npm run build`
5. `npm run check`

---

## 👤 Autor

**Davi Gomes Florencio**

- [Site](https://davigomesflorencio.com.br)
- [GitHub](https://github.com/davigomesflorencio)
- [LinkedIn](https://www.linkedin.com/in/davi-g-883b7a12a/)
