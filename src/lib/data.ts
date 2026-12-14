import type { Cliente, PerguntaMigracao } from "./types";

/** Clientes de demonstração com visões distintas de contrato. */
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

export function getCliente(id: string): Cliente | undefined {
  return CLIENTES.find((c) => c.id === id);
}
