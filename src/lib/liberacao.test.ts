import assert from "node:assert/strict";
import { CLIENTES, PERGUNTAS } from "./data";
import {
  contratoLiberaModulo,
  filtrarPerguntasVisiveis,
  modalidadeLiberaPergunta,
  perguntaVisivel,
} from "./liberacao";
import type { OverridesMap } from "./types";

const alpha = CLIENTES[0];
const beta = CLIENTES[1];

assert.equal(modalidadeLiberaPergunta("MANUT"), true);
assert.equal(modalidadeLiberaPergunta("LUT"), true);
assert.equal(modalidadeLiberaPergunta("CDU"), true);
assert.equal(modalidadeLiberaPergunta("LIC"), false);

assert.equal(contratoLiberaModulo(alpha, "HCM"), true); // MANUT
assert.equal(contratoLiberaModulo(alpha, "FLUIG"), false); // LIC
assert.equal(contratoLiberaModulo(beta, "HCM"), false); // LIC
assert.equal(contratoLiberaModulo(beta, "ERP"), true); // MANUT

const none: OverridesMap = {};
assert.equal(
  perguntaVisivel(alpha, PERGUNTAS.find((p) => p.id === "q-hcm")!, none),
  true,
);
assert.equal(
  perguntaVisivel(alpha, PERGUNTAS.find((p) => p.id === "q-fluig")!, none),
  false,
);

const forceShow: OverridesMap = { FLUIG: "liberado" };
assert.equal(
  perguntaVisivel(alpha, PERGUNTAS.find((p) => p.id === "q-fluig")!, forceShow),
  true,
);

const forceHide: OverridesMap = { HCM: "oculto" };
assert.equal(
  perguntaVisivel(alpha, PERGUNTAS.find((p) => p.id === "q-hcm")!, forceHide),
  false,
);

const visiveisAlpha = filtrarPerguntasVisiveis(alpha, PERGUNTAS, none).map(
  (p) => p.moduloCodigo,
);
assert.deepEqual(visiveisAlpha.sort(), ["ERP", "FISCAL", "HCM"].sort());

const visiveisBeta = filtrarPerguntasVisiveis(beta, PERGUNTAS, none).map(
  (p) => p.moduloCodigo,
);
assert.deepEqual(visiveisBeta.sort(), ["ERP", "LOGISTICA"].sort());

console.log("liberacao.test.ts: ok");
