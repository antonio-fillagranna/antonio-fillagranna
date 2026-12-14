# QIC Assessment — Melhoria 372

Liberação automática das perguntas do QIC conforme a visão do contrato do cliente, com override manual do executivo.

## Regra de negócio

- Se o contrato tiver um módulo (ex.: HCM) nas modalidades **MANUT**, **LUT** ou **CDU**, a pergunta correspondente é liberada automaticamente (ex.: “Vai realizar a migração do HCM?”).
- Modalidades como LIC / ASSIN / CLOUD **não** liberam perguntas de migração por padrão.
- O executivo pode **liberar** ou **ocultar** módulos manualmente, sobrescrevendo a regra automática.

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

- `/` — visão geral + prévia das perguntas liberadas
- `/executivo` — contrato + liberar/ocultar módulos
- `/assessment` — perguntas visíveis ao cliente

Dados de demonstração ficam em `src/lib/data.ts`. Overrides e respostas persistem no `localStorage` do navegador.
