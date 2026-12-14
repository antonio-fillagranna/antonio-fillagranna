import {
  MODALIDADES_LIBERACAO,
  type Cliente,
  type ModuloCodigo,
  type ModuloContrato,
  type OverrideStatus,
  type OverridesMap,
  type PerguntaMigracao,
} from "./types";

export function modalidadeLiberaPergunta(
  modalidade: ModuloContrato["modalidade"],
): boolean {
  return (MODALIDADES_LIBERACAO as readonly string[]).includes(modalidade);
}

/** Regra automática: módulo presente no contrato em MANUT, LUT ou CDU. */
export function contratoLiberaModulo(
  cliente: Cliente,
  moduloCodigo: ModuloCodigo,
): boolean {
  return cliente.modulos.some(
    (m) => m.codigo === moduloCodigo && modalidadeLiberaPergunta(m.modalidade),
  );
}

export function getOverride(
  overrides: OverridesMap,
  moduloCodigo: ModuloCodigo,
): OverrideStatus {
  return overrides[moduloCodigo] ?? "auto";
}

/**
 * Visibilidade final da pergunta:
 * - liberado: executivo força exibição
 * - oculto: executivo força ocultação
 * - auto: segue a visão do contrato (MANUT / LUT / CDU)
 */
export function perguntaVisivel(
  cliente: Cliente,
  pergunta: PerguntaMigracao,
  overrides: OverridesMap,
): boolean {
  const override = getOverride(overrides, pergunta.moduloCodigo);
  if (override === "liberado") return true;
  if (override === "oculto") return false;
  return contratoLiberaModulo(cliente, pergunta.moduloCodigo);
}

export function filtrarPerguntasVisiveis(
  cliente: Cliente,
  perguntas: PerguntaMigracao[],
  overrides: OverridesMap,
): PerguntaMigracao[] {
  return perguntas.filter((p) => perguntaVisivel(cliente, p, overrides));
}

export function motivoLiberacao(
  cliente: Cliente,
  moduloCodigo: ModuloCodigo,
  overrides: OverridesMap,
): string {
  const override = getOverride(overrides, moduloCodigo);
  if (override === "liberado") {
    return "Liberado manualmente pelo executivo";
  }
  if (override === "oculto") {
    return "Ocultado manualmente pelo executivo";
  }

  const modulo = cliente.modulos.find((m) => m.codigo === moduloCodigo);
  if (!modulo) {
    return "Módulo não consta no contrato — pergunta oculta";
  }
  if (modalidadeLiberaPergunta(modulo.modalidade)) {
    return `Contrato: ${modulo.nome} em ${modulo.modalidade} — pergunta liberada`;
  }
  return `Contrato: ${modulo.nome} em ${modulo.modalidade} — modalidade não libera migração`;
}

export function emptyOverrides(): OverridesMap {
  return {};
}
