"use client";

import { AssessmentForm } from "@/components/AssessmentForm";
import { useAssessment } from "@/context/AssessmentContext";

export default function AssessmentPage() {
  const { cliente, perguntasVisiveis } = useAssessment();

  return (
    <div className="stack">
      <section className="hero">
        <p className="eyebrow">Visão cliente</p>
        <h1>Assessment QIC</h1>
        <p>
          {cliente.nome} responde apenas às {perguntasVisiveis.length} pergunta
          {perguntasVisiveis.length === 1 ? "" : "s"} liberada
          {perguntasVisiveis.length === 1 ? "" : "s"} pelo contrato ou pelo
          executivo — sem misturar produtos não contratados.
        </p>
      </section>
      <AssessmentForm />
    </div>
  );
}
