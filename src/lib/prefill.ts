import type {
  Cliente,
  OrigemResposta,
  PerguntaDimensionamento,
  RespostasMap,
} from "./types";

export function valorConsulta(
  cliente: Cliente,
  campo: PerguntaDimensionamento["campo"],
): string | undefined {
  const raw = cliente.consultaInfra[campo];
  if (raw === undefined || raw === null) return undefined;
  const trimmed = String(raw).trim();
  return trimmed === "" ? undefined : trimmed;
}

/** Valores iniciais vindos da Consulta Cliente (quando existirem). */
export function prefillFromConsulta(
  cliente: Cliente,
  perguntas: PerguntaDimensionamento[],
): RespostasMap {
  const out: RespostasMap = {};
  for (const p of perguntas) {
    const v = valorConsulta(cliente, p.campo);
    if (v !== undefined) out[p.id] = v;
  }
  return out;
}

/**
 * Resposta efetiva: override manual do Assessment ganha da Consulta.
 * Se não houver override, usa o valor da Consulta Cliente.
 */
export function respostaEfetiva(
  cliente: Cliente,
  pergunta: PerguntaDimensionamento,
  manuais: RespostasMap,
): string {
  if (Object.prototype.hasOwnProperty.call(manuais, pergunta.id)) {
    return manuais[pergunta.id] ?? "";
  }
  return valorConsulta(cliente, pergunta.campo) ?? "";
}

export function origemResposta(
  cliente: Cliente,
  pergunta: PerguntaDimensionamento,
  manuais: RespostasMap,
): OrigemResposta {
  const consulta = valorConsulta(cliente, pergunta.campo);
  const temManual = Object.prototype.hasOwnProperty.call(manuais, pergunta.id);

  if (temManual) {
    const manual = manuais[pergunta.id] ?? "";
    if (consulta !== undefined && manual === consulta) return "consulta";
    if (manual.trim() === "" && consulta === undefined) return "vazio";
    return "manual";
  }

  if (consulta !== undefined) return "consulta";
  return "vazio";
}

export function resumoPrefill(
  cliente: Cliente,
  perguntas: PerguntaDimensionamento[],
  manuais: RespostasMap,
): { daConsulta: number; manuais: number; vazios: number } {
  let daConsulta = 0;
  let manuaisCount = 0;
  let vazios = 0;
  for (const p of perguntas) {
    const o = origemResposta(cliente, p, manuais);
    if (o === "consulta") daConsulta += 1;
    else if (o === "manual") manuaisCount += 1;
    else vazios += 1;
  }
  return { daConsulta, manuais: manuaisCount, vazios };
}
