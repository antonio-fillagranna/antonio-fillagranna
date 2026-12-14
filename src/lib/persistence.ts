import type { OverridesMap, RespostasMap } from "./types";

export type Persisted = {
  clienteId: string;
  overridesByCliente: Record<string, OverridesMap>;
  respostasByCliente: Record<string, RespostasMap>;
  /** Overrides manuais do mapeamento de infra (por cima da Consulta Cliente). */
  infraByCliente: Record<string, RespostasMap>;
};

export const STORAGE_KEY = "qic-assessment-372";

export const DEFAULT_PERSISTED: Persisted = {
  clienteId: "cli-alpha",
  overridesByCliente: {},
  respostasByCliente: {},
  infraByCliente: {},
};

let cachedRaw: string | null = null;
let cachedSnapshot: Persisted = DEFAULT_PERSISTED;
const listeners = new Set<() => void>();

function parsePersisted(raw: string | null): Persisted {
  if (!raw) return DEFAULT_PERSISTED;
  try {
    const parsed = JSON.parse(raw) as Persisted;
    return {
      clienteId: parsed.clienteId || DEFAULT_PERSISTED.clienteId,
      overridesByCliente: parsed.overridesByCliente ?? {},
      respostasByCliente: parsed.respostasByCliente ?? {},
      infraByCliente: parsed.infraByCliente ?? {},
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

function readRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Snapshot estável: só troca de referência quando o conteúdo muda. */
export function getPersistedSnapshot(): Persisted {
  if (typeof window === "undefined") return DEFAULT_PERSISTED;
  const raw = readRaw();
  if (raw === cachedRaw) return cachedSnapshot;
  cachedRaw = raw;
  cachedSnapshot = parsePersisted(raw);
  return cachedSnapshot;
}

export function getServerPersistedSnapshot(): Persisted {
  return DEFAULT_PERSISTED;
}

export function subscribePersisted(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) listener();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

export function writePersisted(next: Persisted): void {
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedSnapshot = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, raw);
  }
  listeners.forEach((l) => l());
}

export function patchPersisted(patch: Partial<Persisted>): void {
  writePersisted({ ...getPersistedSnapshot(), ...patch });
}
