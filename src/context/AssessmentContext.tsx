"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { CLIENTES, PERGUNTAS, PERGUNTAS_INFRA, getCliente } from "@/lib/data";
import {
  emptyOverrides,
  filtrarPerguntasVisiveis,
  motivoLiberacao,
} from "@/lib/liberacao";
import {
  origemResposta,
  respostaEfetiva,
  resumoPrefill,
} from "@/lib/prefill";
import {
  getPersistedSnapshot,
  getServerPersistedSnapshot,
  patchPersisted,
  subscribePersisted,
} from "@/lib/persistence";
import type {
  Cliente,
  ModuloCodigo,
  OrigemResposta,
  OverrideStatus,
  OverridesMap,
  PerguntaDimensionamento,
  PerguntaMigracao,
  RespostasMap,
} from "@/lib/types";

type AssessmentContextValue = {
  clientes: Cliente[];
  cliente: Cliente;
  setClienteId: (id: string) => void;
  overrides: OverridesMap;
  setOverride: (modulo: ModuloCodigo, status: OverrideStatus) => void;
  resetOverrides: () => void;
  perguntasVisiveis: PerguntaMigracao[];
  todasPerguntas: PerguntaMigracao[];
  respostas: RespostasMap;
  setResposta: (perguntaId: string, valor: string) => void;
  motivo: (modulo: ModuloCodigo) => string;
  perguntasInfra: PerguntaDimensionamento[];
  infraManuais: RespostasMap;
  getInfraValor: (pergunta: PerguntaDimensionamento) => string;
  getInfraOrigem: (pergunta: PerguntaDimensionamento) => OrigemResposta;
  setInfraValor: (perguntaId: string, valor: string) => void;
  restaurarInfraConsulta: (perguntaId: string) => void;
  resumoInfra: { daConsulta: number; manuais: number; vazios: number };
};

const AssessmentContext = createContext<AssessmentContextValue | null>(null);

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const persisted = useSyncExternalStore(
    subscribePersisted,
    getPersistedSnapshot,
    getServerPersistedSnapshot,
  );

  const cliente = useMemo(
    () => getCliente(persisted.clienteId) ?? CLIENTES[0],
    [persisted.clienteId],
  );

  const overrides = useMemo(
    () => persisted.overridesByCliente[cliente.id] ?? emptyOverrides(),
    [persisted.overridesByCliente, cliente.id],
  );
  const respostas = useMemo(
    () => persisted.respostasByCliente[cliente.id] ?? {},
    [persisted.respostasByCliente, cliente.id],
  );
  const infraManuais = useMemo(
    () => persisted.infraByCliente[cliente.id] ?? {},
    [persisted.infraByCliente, cliente.id],
  );

  const setClienteId = useCallback((id: string) => {
    if (getCliente(id)) patchPersisted({ clienteId: id });
  }, []);

  const setOverride = useCallback(
    (modulo: ModuloCodigo, status: OverrideStatus) => {
      const current = {
        ...(getPersistedSnapshot().overridesByCliente[cliente.id] ??
          emptyOverrides()),
      };
      if (status === "auto") {
        delete current[modulo];
      } else {
        current[modulo] = status;
      }
      patchPersisted({
        overridesByCliente: {
          ...getPersistedSnapshot().overridesByCliente,
          [cliente.id]: current,
        },
      });
    },
    [cliente.id],
  );

  const resetOverrides = useCallback(() => {
    const next = { ...getPersistedSnapshot().overridesByCliente };
    delete next[cliente.id];
    patchPersisted({ overridesByCliente: next });
  }, [cliente.id]);

  const setResposta = useCallback(
    (perguntaId: string, valor: string) => {
      const snap = getPersistedSnapshot();
      patchPersisted({
        respostasByCliente: {
          ...snap.respostasByCliente,
          [cliente.id]: {
            ...(snap.respostasByCliente[cliente.id] ?? {}),
            [perguntaId]: valor,
          },
        },
      });
    },
    [cliente.id],
  );

  const setInfraValor = useCallback(
    (perguntaId: string, valor: string) => {
      const snap = getPersistedSnapshot();
      patchPersisted({
        infraByCliente: {
          ...snap.infraByCliente,
          [cliente.id]: {
            ...(snap.infraByCliente[cliente.id] ?? {}),
            [perguntaId]: valor,
          },
        },
      });
    },
    [cliente.id],
  );

  const restaurarInfraConsulta = useCallback(
    (perguntaId: string) => {
      const snap = getPersistedSnapshot();
      const current = { ...(snap.infraByCliente[cliente.id] ?? {}) };
      delete current[perguntaId];
      patchPersisted({
        infraByCliente: {
          ...snap.infraByCliente,
          [cliente.id]: current,
        },
      });
    },
    [cliente.id],
  );

  const perguntasVisiveis = useMemo(
    () => filtrarPerguntasVisiveis(cliente, PERGUNTAS, overrides),
    [cliente, overrides],
  );

  const motivo = useCallback(
    (modulo: ModuloCodigo) => motivoLiberacao(cliente, modulo, overrides),
    [cliente, overrides],
  );

  const getInfraValor = useCallback(
    (pergunta: PerguntaDimensionamento) =>
      respostaEfetiva(cliente, pergunta, infraManuais),
    [cliente, infraManuais],
  );

  const getInfraOrigem = useCallback(
    (pergunta: PerguntaDimensionamento) =>
      origemResposta(cliente, pergunta, infraManuais),
    [cliente, infraManuais],
  );

  const resumoInfra = useMemo(
    () => resumoPrefill(cliente, PERGUNTAS_INFRA, infraManuais),
    [cliente, infraManuais],
  );

  const value: AssessmentContextValue = {
    clientes: CLIENTES,
    cliente,
    setClienteId,
    overrides,
    setOverride,
    resetOverrides,
    perguntasVisiveis,
    todasPerguntas: PERGUNTAS,
    respostas,
    setResposta,
    motivo,
    perguntasInfra: PERGUNTAS_INFRA,
    infraManuais,
    getInfraValor,
    getInfraOrigem,
    setInfraValor,
    restaurarInfraConsulta,
    resumoInfra,
  };

  return (
    <AssessmentContext.Provider value={value}>
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const ctx = useContext(AssessmentContext);
  if (!ctx) {
    throw new Error("useAssessment must be used within AssessmentProvider");
  }
  return ctx;
}
