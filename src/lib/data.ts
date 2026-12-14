import type { Cliente, PerguntaDimensionamento, PerguntaMigracao } from "./types";

/** Clientes de demonstração com visões distintas de contrato e Consulta Cliente. */
export const CLIENTES: Cliente[] = [
  {
    id: "cli-alpha",
    nome: "Alpha Indústria Ltda",
    cnpj: "12.345.678/0001-90",
    executivo: "Mariana Costa",
    modulos: [
      { codigo: "HCM", nome: "HCM", modalidade: "MANUT" },
      { codigo: "ERP", nome: "ERP Protheus", modalidade: "LUT" },
      { codigo: "FLUIG", nome: "Fluig", modalidade: "LIC" },
      { codigo: "FISCAL", nome: "Fiscal", modalidade: "CDU" },
    ],
    consultaInfra: {
      usuarios: "320",
      usuariosSimultaneos: "85",
      empresas: "4",
      ambiente: "hibrido",
      bancoDados: "SQL Server 2019",
      storageGb: "1200",
      servidores: "6",
      versaoAtual: "12.1.33",
    },
  },
  {
    id: "cli-beta",
    nome: "Beta Serviços S.A.",
    cnpj: "98.765.432/0001-10",
    executivo: "Ricardo Alves",
    modulos: [
      { codigo: "ERP", nome: "ERP Protheus", modalidade: "MANUT" },
      { codigo: "LOGISTICA", nome: "Logística", modalidade: "LUT" },
      { codigo: "CRM", nome: "CRM", modalidade: "ASSIN" },
      { codigo: "HCM", nome: "HCM", modalidade: "LIC" },
    ],
    consultaInfra: {
      usuarios: "140",
      ambiente: "on-premise",
      bancoDados: "Oracle 19c",
      // demais campos ausentes → cliente/executivo preenche no Assessment
    },
  },
  {
    id: "cli-gamma",
    nome: "Gamma Comércio ME",
    cnpj: "11.222.333/0001-44",
    executivo: "Mariana Costa",
    modulos: [
      { codigo: "HCM", nome: "HCM", modalidade: "CDU" },
      { codigo: "RMS", nome: "RM Sistemas", modalidade: "MANUT" },
      { codigo: "FLUIG", nome: "Fluig", modalidade: "LUT" },
    ],
    consultaInfra: {},
  },
];

export const PERGUNTAS: PerguntaMigracao[] = [
  {
    id: "q-hcm",
    moduloCodigo: "HCM",
    texto: "Vai realizar a migração do HCM?",
    ajuda: "Liberada quando o contrato possui HCM em MANUT, LUT ou CDU.",
  },
  {
    id: "q-erp",
    moduloCodigo: "ERP",
    texto: "Vai realizar a migração do ERP?",
    ajuda: "Liberada quando o contrato possui ERP em MANUT, LUT ou CDU.",
  },
  {
    id: "q-fluig",
    moduloCodigo: "FLUIG",
    texto: "Vai realizar a migração do Fluig?",
    ajuda: "Liberada quando o contrato possui Fluig em MANUT, LUT ou CDU.",
  },
  {
    id: "q-rms",
    moduloCodigo: "RMS",
    texto: "Vai realizar a migração do RM?",
    ajuda: "Liberada quando o contrato possui RM em MANUT, LUT ou CDU.",
  },
  {
    id: "q-log",
    moduloCodigo: "LOGISTICA",
    texto: "Vai realizar a migração de Logística?",
    ajuda: "Liberada quando o contrato possui Logística em MANUT, LUT ou CDU.",
  },
  {
    id: "q-fiscal",
    moduloCodigo: "FISCAL",
    texto: "Vai realizar a migração do Fiscal?",
    ajuda: "Liberada quando o contrato possui Fiscal em MANUT, LUT ou CDU.",
  },
  {
    id: "q-crm",
    moduloCodigo: "CRM",
    texto: "Vai realizar a migração do CRM?",
    ajuda: "Liberada quando o contrato possui CRM em MANUT, LUT ou CDU.",
  },
];

/** Perguntas de dimensionamento da infra no Mapeamento da necessidade. */
export const PERGUNTAS_INFRA: PerguntaDimensionamento[] = [
  {
    id: "infra-usuarios",
    campo: "usuarios",
    texto: "Quantidade de usuários",
    tipo: "number",
    ajuda: "Total de usuários nominais do ambiente.",
  },
  {
    id: "infra-simultaneos",
    campo: "usuariosSimultaneos",
    texto: "Usuários simultâneos",
    tipo: "number",
    ajuda: "Pico estimado de sessão simultânea.",
  },
  {
    id: "infra-empresas",
    campo: "empresas",
    texto: "Quantidade de empresas / filiais",
    tipo: "number",
  },
  {
    id: "infra-ambiente",
    campo: "ambiente",
    texto: "Ambiente atual",
    tipo: "select",
    opcoes: [
      { value: "on-premise", label: "On-premise" },
      { value: "cloud", label: "Cloud" },
      { value: "hibrido", label: "Híbrido" },
    ],
  },
  {
    id: "infra-banco",
    campo: "bancoDados",
    texto: "Banco de dados",
    tipo: "text",
  },
  {
    id: "infra-storage",
    campo: "storageGb",
    texto: "Storage estimado (GB)",
    tipo: "number",
  },
  {
    id: "infra-servidores",
    campo: "servidores",
    texto: "Quantidade de servidores",
    tipo: "number",
  },
  {
    id: "infra-versao",
    campo: "versaoAtual",
    texto: "Versão atual do produto",
    tipo: "text",
  },
];

export const INFRA_LABELS: Record<string, string> = {
  usuarios: "Usuários",
  usuariosSimultaneos: "Usuários simultâneos",
  empresas: "Empresas / filiais",
  ambiente: "Ambiente",
  bancoDados: "Banco de dados",
  storageGb: "Storage (GB)",
  servidores: "Servidores",
  versaoAtual: "Versão atual",
};

export function getCliente(id: string): Cliente | undefined {
  return CLIENTES.find((c) => c.id === id);
}

export function formatInfraValor(campo: string, valor: string): string {
  if (campo === "ambiente") {
    const map: Record<string, string> = {
      "on-premise": "On-premise",
      cloud: "Cloud",
      hibrido: "Híbrido",
    };
    return map[valor] ?? valor;
  }
  return valor;
}
