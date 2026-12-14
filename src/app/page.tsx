"use client";

import Link from "next/link";
import { ContratoPanel } from "@/components/ContratoPanel";
import { useAssessment } from "@/context/AssessmentContext";
import { modalidadeLiberaPergunta } from "@/lib/liberacao";

export default function HomePage() {
  const { cliente, perguntasVisiveis, overrides, resumoInfra } = useAssessment();

  const modulosQueLiberam = cliente.modulos.filter((m) =>
    modalidadeLiberaPergunta(m.modalidade),
  ).length;
  const overridesAtivos = Object.values(overrides).filter(
    (v) => v === "liberado" || v === "oculto",
  ).length;

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Melhoria 372</p>
        <h1>QIC certo para o contrato — e infra já preenchida</h1>
        <p>
          Libera perguntas de migração só para módulos contratados (MANUT, LUT,
          CDU) e, no Mapeamento da necessidade, traz o dimensionamento da
          infraestrutura automaticamente quando a Consulta Cliente já tem o
          dado — com aviso claro na tela para evitar preenchimento errado.
        </p>
        <div className="cta-row">
          <Link href="/consulta" className="btn primary">
            Abrir Consulta clientes
          </Link>
          <Link href="/assessment#mapeamento" className="btn ghost">
            Ver Mapeamento da necessidade
          </Link>
        </div>
      </section>

      <div className="stat-strip">
        <div className="stat">
          <strong>{modulosQueLiberam}</strong>
          <span>módulos liberando por contrato</span>
        </div>
        <div className="stat">
          <strong>{perguntasVisiveis.length}</strong>
          <span>perguntas de migração visíveis</span>
        </div>
        <div className="stat">
          <strong>{resumoInfra.daConsulta}</strong>
          <span>campos pré-preenchidos da Consulta</span>
        </div>
      </div>

      <div className="grid-2">
        <ContratoPanel cliente={cliente} />
        <section className="panel" aria-labelledby="preview-title">
          <div className="panel-head">
            <h2 id="preview-title">Prévia do Assessment</h2>
            <p>
              Migração liberada + dimensionamento com origem na Consulta
              Cliente.
            </p>
          </div>
          {perguntasVisiveis.length === 0 ? (
            <div className="empty-state">
              <p>Nenhuma pergunta de migração liberada neste momento.</p>
            </div>
          ) : (
            <ul className="summary-list">
              {perguntasVisiveis.map((p) => (
                <li key={p.id} className="summary-item">
                  <strong>{p.texto}</strong>
                  <span className="badge ok">{p.moduloCodigo}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="motivo" style={{ marginTop: "0.9rem" }}>
            Overrides manuais do executivo: {overridesAtivos}. Campos de infra
            ainda vazios: {resumoInfra.vazios}.
          </p>
        </section>
      </div>
    </>
  );
}
