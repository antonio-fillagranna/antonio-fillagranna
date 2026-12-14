/** Modalidades contratuais que liberam perguntas de migração no QIC. */
export const MODALIDADES_LIBERACAO = ["MANUT", "LUT", "CDU"] as const;

export type ModalidadeLiberacao = (typeof MODALIDADES_LIBERACAO)[number];

export type Modalidade =
  | ModalidadeLiberacao
  | "LIC"
  | "ASSIN"
  | "CLOUD"
  | "OUTROS";

export type ModuloCodigo =
  | "HCM"
  | "ERP"
  | "FLUIG"
  | "RMS"
  | "LOGISTICA"
  | "FISCAL"
  | "CRM";

/** Override manual do executivo sobre a regra automática do contrato. */
export type OverrideStatus = "auto" | "liberado" | "oculto";

export interface ModuloContrato {
  codigo: ModuloCodigo;
  nome: string;
  modalidade: Modalidade;
}

export interface Cliente {
  id: string;
  nome: string;
  cnpj: string;
  executivo: string;
  modulos: ModuloContrato[];
}

export interface PerguntaMigracao {
  id: string;
  moduloCodigo: ModuloCodigo;
  texto: string;
  ajuda?: string;
}

export type RespostasMap = Record<string, string>;

export type OverridesMap = Partial<Record<ModuloCodigo, OverrideStatus>>;
