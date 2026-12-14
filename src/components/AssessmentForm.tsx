"use client";

import { useAssessment } from "@/context/AssessmentContext";

const OPCOES = [
  { value: "sim", label: "Sim" },
  { value: "nao", label: "Não" },
  { value: "avaliando", label: "Ainda avaliando" },
];

export function AssessmentForm() {
  const { cliente, perguntasVisiveis, respostas, setResposta, motivo } =
    useAssessment();

  return (
    <section className="panel assessment" aria-labelledby="assessment-title">
      <div className="panel-head">
        <h2 id="assessment-title">Assessment QIC — migração</h2>
        <p>
          Perguntas liberadas automaticamente conforme o contrato de{" "}
          <strong>{cliente.nome}</strong>, com ajustes manuais do executivo
          quando houver.
        </p>
      </div>

      {perguntasVisiveis.length === 0 ? (
        <div className="empty-state" role="status">
          <p>
            Nenhuma pergunta de migração liberada para este cliente no momento.
          </p>
          <p className="muted">
            Verifique os módulos em MANUT, LUT ou CDU no contrato, ou peça ao
            executivo para liberar um módulo manualmente.
          </p>
        </div>
      ) : (
        <ol className="question-list">
          {perguntasVisiveis.map((pergunta, index) => (
            <li key={pergunta.id} className="question">
              <div className="question-head">
                <span className="q-index">{index + 1}</span>
                <div>
                  <h3>{pergunta.texto}</h3>
                  <p className="motivo">{motivo(pergunta.moduloCodigo)}</p>
                </div>
              </div>
              <fieldset className="answer-group">
                <legend className="sr-only">{pergunta.texto}</legend>
                {OPCOES.map((opt) => (
                  <label key={opt.value} className="chip">
                    <input
                      type="radio"
                      name={pergunta.id}
                      value={opt.value}
                      checked={respostas[pergunta.id] === opt.value}
                      onChange={() => setResposta(pergunta.id, opt.value)}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </fieldset>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
