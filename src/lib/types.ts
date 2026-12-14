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

/** Dados já cadastrados na Consulta Cliente (fonte para pré-preenchimento). */
export type CampoInfra =
  | "usuarios"
  | "usuariosSimultaneos"
  | "empresas"
  | "ambiente"
  | "bancoDados"
  | "storageGb"
  | "servidores"
  | "versaoAtual";

export type ConsultaInfra = Partial<Record<CampoInfra, string>>;

export interface Cliente {
  id: string;
  nome: string;
  cnpj: string;
  executivo: string;
  modulos: ModuloContrato[];
  /** Infraestrutura já conhecida na Consulta Cliente (pode ser parcial). */
  consultaInfra: ConsultaInfra;
}

export interface PerguntaMigracao {
  id: string;
  moduloCodigo: ModuloCodigo;
  texto: string;
  ajuda?: string;
}

export type TipoPerguntaInfra = "number" | "text" | "select";

export interface PerguntaDimensionamento {
  id: string;
  campo: CampoInfra;
  texto: string;
  tipo: TipoPerguntaInfra;
  opcoes?: { value: string; label: string }[];
  ajuda?: string;
}

export type OrigemResposta = "consulta" | "manual" | "vazio";

export type RespostasMap = Record<string, string>;

export type OverridesMap = Partial<Record<ModuloCodigo, OverrideStatus>>;
