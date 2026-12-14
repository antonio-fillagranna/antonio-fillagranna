"use client";

import { useAssessment } from "@/context/AssessmentContext";
import { formatInfraValor } from "@/lib/data";
import type { OrigemResposta, PerguntaDimensionamento } from "@/lib/types";

function origemLabel(origem: OrigemResposta): { text: string; className: string } {
  if (origem === "consulta") {
    return {
      text: "Pré-preenchido pela Consulta Cliente",
      className: "badge ok",
    };
  }
  if (origem === "manual") {
    return {
      text: "Alterado manualmente",
      className: "badge warn",
    };
  }
  return {
    text: "Sem dado na Consulta — preencha manualmente",
    className: "badge muted",
  };
}

function FieldInput({
  pergunta,
  value,
  onChange,
}: {
  pergunta: PerguntaDimensionamento;
  value: string;
  onChange: (v: string) => void;
}) {
  if (pergunta.tipo === "select") {
    return (
      <select
        id={pergunta.id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Selecione…</option>
        {pergunta.opcoes?.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    );
  }

  return (
    <input
      id={pergunta.id}
      type={pergunta.tipo === "number" ? "number" : "text"}
      inputMode={pergunta.tipo === "number" ? "numeric" : undefined}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Informe o valor"
    />
  );
}

export function MapeamentoForm() {
  const {
    cliente,
    perguntasInfra,
    getInfraValor,
    getInfraOrigem,
    setInfraValor,
    restaurarInfraConsulta,
    resumoInfra,
  } = useAssessment();

  return (
    <section
      id="mapeamento"
      className="panel assessment"
      aria-labelledby="mapeamento-title"
    >
      <div className="panel-head">
        <h2 id="mapeamento-title">Mapeamento da necessidade</h2>
        <p>
          Dimensionamento da infraestrutura para <strong>{cliente.nome}</strong>.
          Validamos os campos contra a Consulta Cliente e, quando já existir
          informação, trazemos preenchido automaticamente.
        </p>
      </div>

      <div className="prefill-banner" role="status">
        <strong>Pré-preenchimento automático ativo.</strong>
        <p>
          {resumoInfra.daConsulta > 0 ? (
            <>
              <span className="badge ok">{resumoInfra.daConsulta}</span> campo
              {resumoInfra.daConsulta === 1 ? "" : "s"} veio
              {resumoInfra.daConsulta === 1 ? "" : "ram"} da Consulta Cliente.
              Revise antes de confirmar — executivos e clientes costumam errar
              esses dados quando digitam de novo.
            </>
          ) : (
            <>
              Não há dados de infraestrutura na Consulta Cliente para este
              registro. Preencha manualmente os campos abaixo.
            </>
          )}
        </p>
        {resumoInfra.vazios > 0 ? (
          <p className="muted">
            {resumoInfra.vazios} campo{resumoInfra.vazios === 1 ? "" : "s"} sem
            dado na Consulta — precisam de preenchimento manual.
          </p>
        ) : null}
      </div>

      <ol className="question-list">
        {perguntasInfra.map((pergunta, index) => {
          const origem = getInfraOrigem(pergunta);
          const label = origemLabel(origem);
          const valor = getInfraValor(pergunta);
          const consultaRaw = cliente.consultaInfra[pergunta.campo];

          return (
            <li
              key={pergunta.id}
              className={
                origem === "consulta"
                  ? "question prefilled"
                  : origem === "manual"
                    ? "question edited"
                    : "question"
              }
            >
              <div className="question-head">
                <span className="q-index">{index + 1}</span>
                <div className="field-copy">
                  <label htmlFor={pergunta.id}>
                    <h3>{pergunta.texto}</h3>
                  </label>
                  <div className="field-meta">
                    <span className={label.className}>{label.text}</span>
                    {origem === "consulta" && consultaRaw ? (
                      <span className="motivo">
                        Valor na Consulta:{" "}
                        {formatInfraValor(pergunta.campo, String(consultaRaw))}
                      </span>
                    ) : null}
                    {origem === "manual" && consultaRaw ? (
                      <button
                        type="button"
                        className="linkish"
                        onClick={() => restaurarInfraConsulta(pergunta.id)}
                      >
                        Restaurar valor da Consulta (
                        {formatInfraValor(pergunta.campo, String(consultaRaw))})
                      </button>
                    ) : null}
                  </div>
                  {pergunta.ajuda ? (
                    <p className="motivo">{pergunta.ajuda}</p>
                  ) : null}
                </div>
              </div>
              <div className="field-control">
                <FieldInput
                  pergunta={pergunta}
                  value={valor}
                  onChange={(v) => setInfraValor(pergunta.id, v)}
                />
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
