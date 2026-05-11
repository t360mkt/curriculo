# Landing Page Executiva — Jhonathan Kern

Este repositório contém a landing page profissional de currículo e portfólio executivo de **Jhonathan Kern**, com posicionamento em **Branding, Growth e Marketing** para contextos B2B e B2C, especialmente em agro e indústrias.

## Visão geral

A aplicação é um frontend estático construído com React, TypeScript, Vite e Tailwind CSS. O conteúdo principal está centralizado em `client/src/pages/Home.tsx`, enquanto os estilos globais, tokens visuais e ajustes responsivos ficam em `client/src/index.css`.

| Item | Configuração |
|---|---|
| Framework | React 19 |
| Linguagem | TypeScript |
| Build tool | Vite |
| Estilo | Tailwind CSS 4 |
| Componentes | shadcn/ui e Radix UI |
| Animações | Framer Motion |
| Saída de build | `dist/` |

## Como rodar localmente

Instale as dependências e inicie o servidor de desenvolvimento:

```bash
pnpm install
pnpm dev
```

Em seguida, acesse o endereço exibido no terminal, normalmente `http://localhost:3000`.

## Como gerar a versão de produção

Para validar TypeScript e gerar os arquivos estáticos de produção, execute:

```bash
pnpm check
pnpm build
```

Os arquivos finais serão gerados na pasta `dist/`.

## Deploy no Vercel

Para publicar no Vercel a partir do GitHub, envie esta pasta para um repositório e configure o projeto com os seguintes valores, caso o Vercel não detecte automaticamente:

| Campo | Valor recomendado |
|---|---|
| Framework Preset | Vite |
| Install Command | `pnpm install` |
| Build Command | `pnpm build` |
| Output Directory | `dist` |

## Estrutura principal

```text
client/
  public/
    jhonathan-hero-principal.png
  src/
    pages/Home.tsx
    index.css
    App.tsx
vite.config.ts
package.json
```

## Observações de portabilidade

A foto principal foi incluída em `client/public/jhonathan-hero-principal.png` e referenciada como `/jhonathan-hero-principal.png`, portanto a página não depende de caminhos internos do ambiente original. A configuração do Vite também foi simplificada para remover plugins de proxy, runtime e coleta de logs específicos do ambiente de desenvolvimento original.
