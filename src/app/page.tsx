"use client";

import Link from "next/link";
import { ContratoPanel } from "@/components/ContratoPanel";
import { useAssessment } from "@/context/AssessmentContext";
import { modalidadeLiberaPergunta } from "@/lib/liberacao";

export default function HomePage() {
  const { cliente, perguntasVisiveis, overrides } = useAssessment();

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
        <h1>QIC liberado pela visão do contrato</h1>
        <p>
          Clientes deixam de ver perguntas de produtos que não contrataram.
          Módulos em MANUT, LUT ou CDU liberam automaticamente a migração no
          Assessment; o executivo ainda pode liberar ou ocultar módulos.
        </p>
        <div className="cta-row">
          <Link href="/executivo" className="btn primary">
            Painel do executivo
          </Link>
          <Link href="/assessment" className="btn ghost">
            Ver Assessment do cliente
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
          <span>perguntas visíveis ao cliente</span>
        </div>
        <div className="stat">
          <strong>{overridesAtivos}</strong>
          <span>overrides manuais do executivo</span>
        </div>
      </div>

      <div className="grid-2">
        <ContratoPanel cliente={cliente} />
        <section className="panel" aria-labelledby="preview-title">
          <div className="panel-head">
            <h2 id="preview-title">Prévia das perguntas</h2>
            <p>
              O que o cliente {cliente.nome} verá agora no Assessment QIC.
            </p>
          </div>
          {perguntasVisiveis.length === 0 ? (
            <div className="empty-state">
              <p>Nenhuma pergunta liberada neste momento.</p>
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
        </section>
      </div>
    </>
  );
}
