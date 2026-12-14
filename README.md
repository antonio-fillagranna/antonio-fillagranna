# QIC Assessment — Melhoria 372

Liberação automática das perguntas do QIC conforme o contrato do cliente, com override do executivo, e pré-preenchimento do **Mapeamento da necessidade** a partir da **Consulta Cliente**.

## Regras

### Liberação por contrato
- Módulo em **MANUT**, **LUT** ou **CDU** → libera a pergunta de migração (ex.: HCM → “Vai realizar a migração do HCM?”).
- O executivo pode **liberar** ou **ocultar** módulos manualmente.

### Dimensionamento da infra (Mapeamento da necessidade)
- Fluxo: **Consulta clientes → Qualificações → Assessment → Mapeamento da necessidade**.
- Campos de dimensionamento são validados contra a Consulta Cliente.
- Quando o dado já existe, vem **pré-preenchido automaticamente**, com aviso claro na tela (“Pré-preenchido pela Consulta Cliente”).
- Sem dado na Consulta, o campo fica vazio para preenchimento manual.
- Alterações manuais ficam marcadas e podem ser restauradas ao valor da Consulta.

## Como rodar

```bash
npm install
npm run dev
```

```bash
npm test
npm run build
```

## Telas

- `/consulta` — Consulta clientes (contrato + infra cadastrada)
- `/executivo` — liberar/ocultar módulos
- `/assessment` — perguntas de migração + mapeamento da necessidade
- `/` — visão geral

Dados de demonstração em `src/lib/data.ts` (Alpha com infra completa, Beta parcial, Gamma vazia).
