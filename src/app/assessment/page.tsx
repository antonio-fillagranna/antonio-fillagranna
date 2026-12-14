"use client";

import { AssessmentForm } from "@/components/AssessmentForm";
import { FlowBreadcrumb } from "@/components/FlowBreadcrumb";
import { MapeamentoForm } from "@/components/MapeamentoForm";
import { useAssessment } from "@/context/AssessmentContext";

export default function AssessmentPage() {
  const { cliente, perguntasVisiveis, resumoInfra } = useAssessment();

  return (
    <div className="stack">
      <FlowBreadcrumb current="Mapeamento da necessidade" />
      <section className="hero">
        <p className="eyebrow">Qualificações · Assessment</p>
        <h1>Assessment QIC</h1>
        <p>
          Em {cliente.nome}: {perguntasVisiveis.length} pergunta
          {perguntasVisiveis.length === 1 ? "" : "s"} de migração liberada
          {perguntasVisiveis.length === 1 ? "" : "s"} pelo contrato, e{" "}
          {resumoInfra.daConsulta} campo
          {resumoInfra.daConsulta === 1 ? "" : "s"} de dimensionamento já
          trazido
          {resumoInfra.daConsulta === 1 ? "" : "s"} da Consulta Cliente.
        </p>
      </section>
      <AssessmentForm />
      <MapeamentoForm />
    </div>
  );
}
