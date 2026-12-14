import type { OverridesMap, RespostasMap } from "./types";

export type Persisted = {
  clienteId: string;
  overridesByCliente: Record<string, OverridesMap>;
  respostasByCliente: Record<string, RespostasMap>;
};

export const STORAGE_KEY = "qic-assessment-372";

export const DEFAULT_PERSISTED: Persisted = {
  clienteId: "cli-alpha",
  overridesByCliente: {},
  respostasByCliente: {},
};

let memory: Persisted = DEFAULT_PERSISTED;
const listeners = new Set<() => void>();

function readFromStorage(): Persisted {
  if (typeof window === "undefined") return DEFAULT_PERSISTED;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Persisted;
    return {
      clienteId: parsed.clienteId || DEFAULT_PERSISTED.clienteId,
      overridesByCliente: parsed.overridesByCliente ?? {},
      respostasByCliente: parsed.respostasByCliente ?? {},
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

export function getPersistedSnapshot(): Persisted {
  if (typeof window === "undefined") return DEFAULT_PERSISTED;
  memory = readFromStorage();
  return memory;
}

export function getServerPersistedSnapshot(): Persisted {
  return DEFAULT_PERSISTED;
}

export function subscribePersisted(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function writePersisted(next: Persisted): void {
  memory = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  listeners.forEach((l) => l());
}

export function patchPersisted(patch: Partial<Persisted>): void {
  writePersisted({ ...getPersistedSnapshot(), ...patch });
}
