# CUPER STORE V3.0

Migração técnica da landing page V2.7 para React, TypeScript e Vite, preservando integralmente a identidade visual e as funcionalidades existentes.

## Requisitos

- Node.js 22.12 ou superior (validado com 24.19.0)
- npm 11 ou superior
- Git
- Google Chrome para os testes Playwright
- Docker Desktop apenas quando o ambiente Supabase local for iniciado na Entrega 1

## Ambiente local

```bash
npm install
npm run dev
```

Acesse `http://127.0.0.1:4173/`.

## Validação

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
npm run test:e2e
```

O comando `npm run validate` executa tipagem, lint, formatação, testes unitários e build.

## Supabase CLI

A CLI está fixada como dependência local. Nenhum projeto Supabase foi criado ou vinculado.

```bash
$env:SUPABASE_TELEMETRY_DISABLED = '1'
$env:SUPABASE_NO_UPDATE_NOTIFIER = '1'
npm exec -- supabase --version
```

## Estado desta entrega

- catálogo temporário local com 32 produtos e 11 categorias;
- filtros, pesquisa, favoritos e sacola preservados;
- links de WhatsApp, localização e conteúdo editorial preservados;
- testes desktop e mobile em Chrome;
- sem banco comercial, Pix, checkout transacional, painel administrativo ou deploy.

A versão estável V2.7 permanece na branch `main` e na tag `v2.7.0-stable`. O desenvolvimento da V3 ocorre exclusivamente em `codex/cuper-store-v3`.
