import assert from "node:assert/strict";
import { CLIENTES, PERGUNTAS_INFRA } from "./data";
import {
  origemResposta,
  prefillFromConsulta,
  respostaEfetiva,
  resumoPrefill,
} from "./prefill";

const alpha = CLIENTES[0];
const beta = CLIENTES[1];
const gamma = CLIENTES[2];

const prefillAlpha = prefillFromConsulta(alpha, PERGUNTAS_INFRA);
assert.equal(prefillAlpha["infra-usuarios"], "320");
assert.equal(prefillAlpha["infra-ambiente"], "hibrido");
assert.equal(Object.keys(prefillAlpha).length, PERGUNTAS_INFRA.length);

const prefillBeta = prefillFromConsulta(beta, PERGUNTAS_INFRA);
assert.equal(prefillBeta["infra-usuarios"], "140");
assert.equal(prefillBeta["infra-simultaneos"], undefined);
assert.ok(Object.keys(prefillBeta).length < PERGUNTAS_INFRA.length);

const prefillGamma = prefillFromConsulta(gamma, PERGUNTAS_INFRA);
assert.deepEqual(prefillGamma, {});

const qUsers = PERGUNTAS_INFRA.find((p) => p.id === "infra-usuarios")!;
assert.equal(origemResposta(alpha, qUsers, {}), "consulta");
assert.equal(respostaEfetiva(alpha, qUsers, {}), "320");
assert.equal(origemResposta(alpha, qUsers, { "infra-usuarios": "400" }), "manual");
assert.equal(respostaEfetiva(alpha, qUsers, { "infra-usuarios": "400" }), "400");
assert.equal(
  origemResposta(alpha, qUsers, { "infra-usuarios": "320" }),
  "consulta",
);

const qSim = PERGUNTAS_INFRA.find((p) => p.id === "infra-simultaneos")!;
assert.equal(origemResposta(beta, qSim, {}), "vazio");
assert.equal(respostaEfetiva(beta, qSim, {}), "");

const resumo = resumoPrefill(alpha, PERGUNTAS_INFRA, {});
assert.equal(resumo.daConsulta, PERGUNTAS_INFRA.length);
assert.equal(resumo.vazios, 0);

const resumoBeta = resumoPrefill(beta, PERGUNTAS_INFRA, {});
assert.equal(resumoBeta.daConsulta, 3);
assert.equal(resumoBeta.vazios, PERGUNTAS_INFRA.length - 3);

console.log("prefill.test.ts: ok");
