"use client";

import Link from "next/link";
import { ConsultaClientePanel } from "@/components/ConsultaClientePanel";
import { ContratoPanel } from "@/components/ContratoPanel";
import { FlowBreadcrumb } from "@/components/FlowBreadcrumb";
import { useAssessment } from "@/context/AssessmentContext";

export default function ConsultaPage() {
  const { cliente } = useAssessment();
  const preenchidos = Object.values(cliente.consultaInfra).filter(
    (v) => v !== undefined && String(v).trim() !== "",
  ).length;

  return (
    <div className="stack">
      <FlowBreadcrumb current="Consulta clientes" />
      <section className="hero">
        <p className="eyebrow">Consulta clientes</p>
        <h1>{cliente.nome}</h1>
        <p>
          Visão cadastral do cliente, incluindo infraestrutura já conhecida.
          Esses dados alimentam o pré-preenchimento do Mapeamento da necessidade
          no Assessment.
        </p>
        <div className="cta-row">
          <Link href="/assessment#mapeamento" className="btn primary">
            Ir ao Mapeamento da necessidade
          </Link>
          <Link href="/executivo" className="btn ghost">
            Liberação de módulos
          </Link>
        </div>
      </section>

      <div className="stat-strip">
        <div className="stat">
          <strong>{preenchidos}</strong>
          <span>campos de infra na Consulta</span>
        </div>
        <div className="stat">
          <strong>{cliente.modulos.length}</strong>
          <span>módulos no contrato</span>
        </div>
        <div className="stat">
          <strong>{cliente.executivo.split(" ")[0]}</strong>
          <span>executivo responsável</span>
        </div>
      </div>

      <div className="grid-2">
        <ConsultaClientePanel cliente={cliente} />
        <ContratoPanel cliente={cliente} />
      </div>
    </div>
  );
}
