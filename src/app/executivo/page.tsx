"use client";

import { ContratoPanel } from "@/components/ContratoPanel";
import { ExecutivoOverrides } from "@/components/ExecutivoOverrides";
import { useAssessment } from "@/context/AssessmentContext";

export default function ExecutivoPage() {
  const { cliente } = useAssessment();

  return (
    <div className="stack">
      <section className="hero">
        <p className="eyebrow">Visão executivo</p>
        <h1>Contrato e liberação de módulos</h1>
        <p>
          Confira a visão contratual de {cliente.nome} e ajuste manualmente
          quais módulos migrados aparecem para o cliente no QIC.
        </p>
      </section>
      <ContratoPanel cliente={cliente} />
      <ExecutivoOverrides />
    </div>
  );
}
