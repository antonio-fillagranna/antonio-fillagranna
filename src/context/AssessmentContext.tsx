"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { CLIENTES, PERGUNTAS, getCliente } from "@/lib/data";
import {
  emptyOverrides,
  filtrarPerguntasVisiveis,
  motivoLiberacao,
} from "@/lib/liberacao";
import {
  getPersistedSnapshot,
  getServerPersistedSnapshot,
  patchPersisted,
  subscribePersisted,
} from "@/lib/persistence";
import type {
  Cliente,
  ModuloCodigo,
  OverrideStatus,
  OverridesMap,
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

  const overrides = persisted.overridesByCliente[cliente.id] ?? emptyOverrides();
  const respostas = persisted.respostasByCliente[cliente.id] ?? {};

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

  const perguntasVisiveis = useMemo(
    () => filtrarPerguntasVisiveis(cliente, PERGUNTAS, overrides),
    [cliente, overrides],
  );

  const motivo = useCallback(
    (modulo: ModuloCodigo) => motivoLiberacao(cliente, modulo, overrides),
    [cliente, overrides],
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
