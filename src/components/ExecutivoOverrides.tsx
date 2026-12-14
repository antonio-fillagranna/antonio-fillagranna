"use client";

import { useAssessment } from "@/context/AssessmentContext";
import { getOverride } from "@/lib/liberacao";
import type { ModuloCodigo, OverrideStatus } from "@/lib/types";

const OPTIONS: { value: OverrideStatus; label: string }[] = [
  { value: "auto", label: "Automático (contrato)" },
  { value: "liberado", label: "Liberar para o cliente" },
  { value: "oculto", label: "Ocultar do cliente" },
];

export function ExecutivoOverrides() {
  const { cliente, todasPerguntas, setOverride, resetOverrides, motivo, overrides } =
    useAssessment();

  const modulosUnicos = Array.from(
    new Map(
      [
        ...cliente.modulos.map((m) => [m.codigo, m.nome] as const),
        ...todasPerguntas.map((p) => [p.moduloCodigo, p.moduloCodigo] as const),
      ],
    ).entries(),
  ) as [ModuloCodigo, string][];

  const nomes = Object.fromEntries(
    cliente.modulos.map((m) => [m.codigo, m.nome]),
  ) as Partial<Record<ModuloCodigo, string>>;

  return (
    <section className="panel" aria-labelledby="override-title">
      <div className="panel-head row">
        <div>
          <h2 id="override-title">Liberação do executivo</h2>
          <p>
            Sobrescreva a regra do contrato para liberar ou ocultar módulos
            migrados. A alteração reflete imediatamente nas perguntas do
            Assessment do cliente.
          </p>
        </div>
        <button type="button" className="btn ghost" onClick={resetOverrides}>
          Restaurar automático
        </button>
      </div>

      <ul className="override-list">
        {modulosUnicos.map(([codigo]) => {
          const status = getOverride(overrides, codigo);
          const nome = nomes[codigo] ?? codigo;
          return (
            <li key={codigo} className="override-row">
              <div>
                <strong>{nome}</strong>
                <p className="motivo">{motivo(codigo)}</p>
              </div>
              <fieldset className="override-controls">
                <legend className="sr-only">Override de {nome}</legend>
                {OPTIONS.map((opt) => (
                  <label key={opt.value} className="radio">
                    <input
                      type="radio"
                      name={`override-${codigo}`}
                      value={opt.value}
                      checked={status === opt.value}
                      onChange={() => setOverride(codigo, opt.value)}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </fieldset>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
